const VNPayConfig = require("../../config/vnpay.config");
const bookingRepository = require("../repositories/booking.repository");
const transactionRepository = require("../repositories/transaction.repository");
const paymentRepo = require("../repositories/payment.repository");
const { RefundPolicy, CarStatus } = require('../utils/EnumCode');
const crypto = require("crypto");
const { checkRefundPercent } = require("../utils/validation");
const axios = require('axios');
const carRepository = require("../repositories/car.repository");

const formatDate = (date) => {
  const pad = (n) => (n < 10 ? "0" + n : n);
  return (
    date.getFullYear() +
    pad(date.getMonth() + 1) +
    pad(date.getDate()) +
    pad(date.getHours()) +
    pad(date.getMinutes()) +
    pad(date.getSeconds())
  );
};

module.exports = {
  createPayment: async (req) => {
    try {
      const {
        userId,
        carId,
        startDate,
        endDate,
        driverInfo,
        paymentMethod,
        amount,
        pickupLocation,
      } = req.body;

      if (!amount || isNaN(amount) || amount <= 0) {
        throw new Error("Số tiền phải lớn hơn 0");
      }
      if (amount > 100000000) {
        throw new Error("Số tiền không được vượt quá 100,000,000 VND");
      }

      const requiredFields = {
        userId: "Thiếu ID người dùng",
        carId: "Thiếu ID xe",
        startDate: "Thiếu ngày bắt đầu thuê",
        endDate: "Thiếu ngày kết thúc thuê",
        driverInfo: "Thiếu thông tin tài xế",
        paymentMethod: "Thiếu phương thức thanh toán",
        pickupLocation: "Thiếu địa điểm nhận xe",
      };

      for (const [field, errorMessage] of Object.entries(requiredFields)) {
        if (!req.body[field]) {
          throw new Error(errorMessage);
        }
      }

      const vnp_TxnRef = VNPayConfig.getRandomNumber(8);

      const booking = await bookingRepository.createBooking({
        user: userId,
        car: carId,
        startDate,
        endDate,
        driverInfo,
        paymentMethod,
        amount,
        pickupLocation,
        status: "pending",
        transactionRef: vnp_TxnRef,
      });

      const ipAddr =
        req.headers["x-forwarded-for"] ||
        req.connection.remoteAddress ||
        req.socket.remoteAddress ||
        (req.connection.socket
          ? req.connection.socket.remoteAddress
          : "127.0.0.1");

      const vnp_Params = {
        vnp_Version: "2.1.0",
        vnp_Command: "pay",
        vnp_TmnCode: VNPayConfig.vnp_TmnCode,
        vnp_Amount: String(Math.round(amount * 100)),
        vnp_CurrCode: "VND",
        vnp_TxnRef,
        vnp_OrderInfo: encodeURIComponent(`Thanh toán thuê xe: ${vnp_TxnRef}`),
        vnp_OrderType: "other",
        vnp_Locale: "vn",
        vnp_ReturnUrl: VNPayConfig.vnp_ReturnUrl,
        vnp_IpAddr: ipAddr.split(",")[0].trim(),
        vnp_CreateDate: formatDate(new Date()),
        vnp_ExpireDate: formatDate(new Date(Date.now() + 15 * 60 * 1000)),
      };

      console.log("VNPay Params:", JSON.stringify(vnp_Params, null, 2));

      // khởi tạo payment 
      const payment = await paymentRepo.createPayment({
        booking: booking._id,
        paymentDate: new Date(),
        amount: amount,
        status: 'pending',
        type: 'booking_payment',
        vnp_OrderInfo: `Thanh toán thuê xe: ${vnp_TxnRef}`,
        vnp_TransactionNo: '',
        vnp_CreateDate: vnp_Params.vnp_CreateDate,
        vnp_TxnRef: vnp_TxnRef,
      })

      const paymentUrl = VNPayConfig.generateVNPayUrl(vnp_Params);

      return {
        paymentUrl,
        bookingId: booking._id,
        transactionRef: vnp_TxnRef,
      };
    } catch (error) {
      console.error("Error in createPayment:", error);
      throw error;
    }
  },

  handleVNPayReturn: async (query) => {
    if (!query.vnp_SecureHash) throw new Error("Missing secure hash");

    const secureHash = query.vnp_SecureHash;
    delete query.vnp_SecureHash;
    delete query.vnp_SecureHashType;

    const signData = new URLSearchParams(
      VNPayConfig.sortObject(query)
    ).toString();
    const signed = VNPayConfig.hmacSHA512(VNPayConfig.vnp_HashSecret, signData);

    if (secureHash !== signed) throw new Error("Invalid checksum");

    const booking = await bookingRepository.findBookingByTransactionRef(
      query.vnp_TxnRef
    );
    const payment = await paymentRepo.findPaymentByFilter({ vnp_TxnRef: query.vnp_TxnRef });
    if (payment) {
      await paymentRepo.updatePaymentById(payment[0]._id, { status: 'paid' });
    } else {
    }

    if (!booking) throw new Error("Booking not found");

    const status = query.vnp_ResponseCode === "00" ? "paid" : "failed";
    await bookingRepository.updateBookingStatus(booking._id, status);
    if(status === "paid"){
      // thanh toán thành công, chuyển trạng thái car sang pending chờ owner xác nhận
      await carRepository.update(booking.car, {status: CarStatus.PENDING});
    }

    return {
      status,
      bookingId: booking._id,
      vnp_Amount: query.vnp_Amount,
    };
  },

  createWalletDeposit: async (req) => {
    try {
      const { userId, amount } = req.body;

      if (!userId || !amount || isNaN(amount) || amount <= 0) {
        throw new Error("Số tiền nạp không hợp lệ");
      }

      if (amount > 100000000) {
        throw new Error(
          "Số tiền nạp vượt quá giới hạn cho phép (100,000,000 VND)"
        );
      }

      const vnp_TxnRef = VNPayConfig.getRandomNumber(8);

      const transaction = await bookingRepository.createTransaction({
        user: userId,
        amount,
        type: "deposit",
        status: "pending",
        transactionRef: vnp_TxnRef,
      });

      const ipAddr =
        req.headers["x-forwarded-for"] ||
        req.connection?.remoteAddress ||
        req.socket?.remoteAddress ||
        "127.0.0.1";

      const vnp_Params = {
        vnp_Version: "2.1.0",
        vnp_Command: "pay",
        vnp_TmnCode: VNPayConfig.vnp_TmnCode,
        vnp_Amount: String(Math.round(amount * 100)),
        vnp_CurrCode: "VND",
        vnp_TxnRef,
        vnp_OrderInfo: encodeURIComponent(`Nạp tiền ví điện tử: ${vnp_TxnRef}`),
        vnp_OrderType: "other",
        vnp_Locale: "vn",
        vnp_ReturnUrl: VNPayConfig.vnp_ReturnWalletUrl,
        vnp_IpAddr: ipAddr.split(",")[0].trim(),
        vnp_CreateDate: formatDate(new Date()),
        vnp_ExpireDate: formatDate(new Date(Date.now() + 15 * 60 * 1000)),
      };

      const paymentUrl = VNPayConfig.generateVNPayUrl(vnp_Params);

      return {
        paymentUrl,
        transactionId: transaction._id,
        transactionRef: vnp_TxnRef,
      };
    } catch (error) {
      console.error("Error in createWalletDeposit:", error);
      throw error;
    }
  },

  handleWalletReturn: async (query) => {
    try {
      const { vnp_ResponseCode, vnp_TxnRef, vnp_SecureHash } = query;

      if (!vnp_SecureHash) throw new Error("Thiếu mã xác thực giao dịch");

      const hash = vnp_SecureHash;
      delete query.vnp_SecureHash;
      delete query.vnp_SecureHashType;

      const signData = new URLSearchParams(
        VNPayConfig.sortObject(query)
      ).toString();
      const signed = VNPayConfig.hmacSHA512(
        VNPayConfig.vnp_HashSecret,
        signData
      );

      if (hash !== signed) throw new Error("Sai mã xác thực");

      const transaction = await transactionRepository.getTransactionsByRef(
        vnp_TxnRef
      );
      if (!transaction) throw new Error("Không tìm thấy giao dịch");

      if (transaction.status !== "pending") {
        return {
          status: "already_processed",
          transactionId: transaction._id,
          amount: transaction.amount,
        };
      }

      const status = vnp_ResponseCode === "00" ? "paid" : "failed";

      if (status === "paid") {
        const user = await bookingRepository.updateUserWallet(
          transaction.user,
          transaction.amount
        );

        await transactionRepository.updateTransaction(transaction._id, {
          status: "paid",
        });

        return {
          status: "paid",
          transactionRef: transaction.transactionRef,
          amount: transaction.amount,
          balanceAfter: user.wallet,
          userId: transaction.user,
        };
      } else {
        await bookingRepository.updateTransaction(transaction._id, {
          status: "failed",
        });

        return {
          status: "failed",
          transactionId: transaction._id,
          amount: transaction.amount,
        };
      }
    } catch (error) {
      console.error("Error in handleWalletReturn:", error);
      throw error;
    }
  },

  /**
   * hoàn tiền quan vnpay, hoàn về tk hoặc về ví
   * @param {*} query 
   */
  handleVNPayRefund: async (query, req) => {
    try {
      // lấy thông tin cần thiết client gửi về để thực hiện refund
      const {
        vnp_TxnRef, // lấy trong db
        vnp_TransactionDate, // lấy trong db
        vnp_CreateBy,
        amount,
        startDate,
        paymentId,
        userRole
      } = query

      console.log('query refund', query)

      // đặt timezone GMT +7
      process.env.TZ = 'Asia/Ho_Chi_Minh';
      if (!amount || isNaN(amount) || amount <= 0) {
        throw new Error("Số tiền phải lớn hơn 0");
      }
      if (amount > 100000000) {
        throw new Error("Số tiền không được vượt quá 100,000,000 VND");
      }

      let vnp_Amount = Math.round(amount * 100);
      let vnp_TransactionType = '02';

      // nếu là customer hủy chuyến, tính toán hoàn tiền, owner hủy => hoàn 100%
      if (userRole == 'customer') {
        // kiểm tra thời gian hủy booking có được hoàn tiền không
        const refundPercent = checkRefundPercent(startDate);

        if (refundPercent > 0 && refundPercent < 1) {
          vnp_Amount = Math.round(amount * 100 * refundPercent);
          vnp_TransactionType = '03';
        }
      }

      // else {
      //   throw new Error('Đã quá hạn có thể hoàn tiền, nếu bạn vẫn muốn hủy đơn đã đăt, bạn sẽ mất hoàn toàn số tiền đã thanh toán');
      // }

      // const requiredFields = {
      //   userId: "Thiếu ID người dùng",
      //   carId: "Thiếu ID xe",
      //   startDate: "Thiếu ngày bắt đầu thuê",
      //   endDate: "Thiếu ngày kết thúc thuê",
      //   driverInfo: "Thiếu thông tin tài xế",
      //   paymentMethod: "Thiếu phương thức thanh toán",
      //   pickupLocation: "Thiếu địa điểm nhận xe",
      // };

      // for (const [field, errorMessage] of Object.entries(requiredFields)) {
      //   if (!req.body[field]) {
      //     throw new Error(errorMessage);
      //   }
      // }

      // khởi tạo các tham số truyền sang vnpay refund
      const vnp_RequestId = VNPayConfig.getRandomNumber(8);
      let vnp_Version = '2.1.0';
      let vnp_Command = 'refund';
      let vnp_OrderInfo = 'Hoan tien GD ma:' + vnp_TxnRef;
      let vnp_TmnCode = VNPayConfig.vnp_TmnCode;

      const vnp_IpAddr =
        req.headers["x-forwarded-for"] ||
        req.connection.remoteAddress ||
        req.socket.remoteAddress ||
        (req.connection.socket
          ? req.connection.socket.remoteAddress
          : "127.0.0.1");

      let vnp_CreateDate = formatDate(new Date());
      let vnp_TransactionNo = '0';

      // nối các tham số lại với nhau bằng | theo yêu cầu của vnpay
      let data = vnp_RequestId + "|" + vnp_Version + "|" + vnp_Command + "|" + vnp_TmnCode + "|" + vnp_TransactionType + "|" + vnp_TxnRef + "|" + vnp_Amount + "|" + vnp_TransactionNo + "|" + vnp_TransactionDate + "|" + vnp_CreateBy + "|" + vnp_CreateDate + "|" + vnp_IpAddr + "|" + vnp_OrderInfo;

      // mã hóa data vừa được nối
      let vnp_SecureHash = VNPayConfig.hmacSHA512(VNPayConfig.vnp_HashSecret, data);

      // object sẽ truyền sang api refund của vnpay - method post
      const dataObj = {
        'vnp_RequestId': vnp_RequestId,               // id giao dịch hoàn trả
        'vnp_Version': vnp_Version,                   // phiên bản api
        'vnp_Command': vnp_Command,                   // mã api sử dụng, hoàn tiền 'refund'
        'vnp_TmnCode': vnp_TmnCode,                   // mã định danh, lấy trong config
        'vnp_TransactionType': vnp_TransactionType,   // loại dao dịch, 02: hoàn 100%, 03: hoàn 1 phần
        'vnp_TxnRef': vnp_TxnRef,                     // mã giao dịch cần hoàn tiền, được tạo ra ở create_payment_url
        'vnp_Amount': vnp_Amount,                     // số tiền hoàn lại <= số tiền đã thanh toán
        'vnp_TransactionNo': vnp_TransactionNo,       // 
        'vnp_CreateBy': vnp_CreateBy,                 // 
        'vnp_OrderInfo': vnp_OrderInfo,               //
        'vnp_TransactionDate': vnp_TransactionDate,   // thời gian tạo transaction - không phải thời gian thực hiện chuyển tiền
        'vnp_CreateDate': vnp_CreateDate,             //
        'vnp_IpAddr': vnp_IpAddr,                     //
        'vnp_SecureHash': vnp_SecureHash              //
      };

      console.log('dataObj', dataObj)

      try {
        const response = await axios.post(VNPayConfig.vnp_ApiUrl, dataObj, {
          headers: {
            'Content-Type': 'application/json'
          }
        })

        console.log('refund response', response.data);
        if (response.data.vnp_ResponseCode == '00') {
          // update payment to refund
          const payment = await paymentRepo.updatePaymentById(paymentId, { status: 'refunded' });
          // update car to inactive
          await carRepository.update(booking.car, {status: CarStatus.INACTIVE});
        }

        return response.data.vnp_ResponseCode;
      } catch (error) {
        throw error
      }
    } catch (error) {
      throw error
    }
  },
};
