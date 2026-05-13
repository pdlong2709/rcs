const momoConfig = require("../../config/momo.config");
const axios = require("axios");
const bookingRepository = require("../repositories/booking.repository");
const transactionRepository = require("../repositories/transaction.repository");

const createPayment = async (paymentRequest) => {
  const {
    amount,
    userId,
    carId,
    startDate,
    endDate,
    driverInfo,
    paymentMethod,
    pickupLocation,
  } = paymentRequest;

  const roundedAmount = Math.round(Number(amount));
  if (!roundedAmount || roundedAmount <= 0) {
    throw new Error("Số tiền không hợp lệ");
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
    if (!paymentRequest[field]) throw new Error(errorMessage);
  }

  const orderId = momoConfig.getRandomNumber(8);
  const requestId = momoConfig.getRandomNumber(10);

  const bookingData = {
    user: userId,
    car: carId,
    startDate,
    endDate,
    driverInfo,
    paymentMethod,
    amount: roundedAmount,
    pickupLocation,
    status: "pending",
    transactionRef: orderId,
  };

  const savedBooking = await bookingRepository.createBooking(bookingData);

  if (paymentMethod.toLowerCase() === "momo") {
    const momoData = {
      partnerCode: momoConfig.partnerCode,
      accessKey: momoConfig.accessKey,
      requestId,
      amount: roundedAmount.toString(),
      orderId,
      orderInfo: `Thanh toán đặt xe ${savedBooking._id}`,
      redirectUrl: momoConfig.returnUrl,
      ipnUrl: momoConfig.notifyUrl,
      extraData: "",
      requestType: "captureWallet",
      lang: "vi",
    };

    momoData.signature = momoConfig.generateSignature(momoData);

    const response = await axios.post(momoConfig.apiUrl, momoData, {
      headers: { "Content-Type": "application/json" },
      timeout: 10000,
    });

    if (response.data && response.data.resultCode === 0) {
      return {
        paymentUrl: response.data.payUrl,
        bookingId: savedBooking._id,
        orderId,
      };
    }

    throw new Error(
      `Momo error: ${response.data?.message || "No response"} (code: ${
        response.data?.resultCode
      })`
    );
  }

  throw new Error("Phương thức thanh toán không hỗ trợ");
};

const processMomoReturn = async (query) => {
  const { orderId, resultCode, amount } = query;

  if (!orderId || !resultCode) {
    throw new Error("Thiếu tham số MoMo trả về");
  }

  const booking = await bookingRepository.findBookingByTransactionRef(orderId);
  if (!booking) throw new Error("Không tìm thấy booking");

  const status = resultCode === "0" ? "paid" : "failed";
  await bookingRepository.updateBookingStatus(booking._id, status);

  return {
    status,
    bookingId: booking._id,
    amount: amount,
    resultCode,
  };
};

const createWalletDeposit = async (req) => {
  const { userId, amount } = req.body;

  if (!userId || !amount || isNaN(amount) || amount <= 0) {
    throw new Error("Số tiền nạp không hợp lệ");
  }

  if (amount > 100000000) {
    throw new Error("Số tiền nạp vượt quá giới hạn (100,000,000 VND)");
  }

  const orderId = momoConfig.getRandomNumber(8);
  const requestId = momoConfig.getRandomNumber(10);

  const transaction = await bookingRepository.createTransaction({
    user: userId,
    amount,
    type: "deposit",
    status: "pending",
    transactionRef: orderId,
  });

  const momoData = {
    partnerCode: momoConfig.partnerCode,
    accessKey: momoConfig.accessKey,
    requestId,
    orderId,
    amount: amount.toString(),
    orderInfo: `Nạp tiền ví MoMo - Ref ${orderId}`,
    redirectUrl: momoConfig.returnWalletUrl, 
    ipnUrl: momoConfig.notifyWalletUrl || momoConfig.notifyUrl, 
    requestType: "captureWallet",
    extraData: "",
    lang: "vi",
  };

  momoData.signature = momoConfig.generateSignature(momoData);

  const response = await axios.post(momoConfig.apiUrl, momoData, {
    headers: { "Content-Type": "application/json" },
    timeout: 10000,
  });

  if (response.data && response.data.resultCode === 0) {
    return {
      paymentUrl: response.data.payUrl,
      transactionId: transaction._id,
      transactionRef: orderId,
    };
  }

  throw new Error(
    `MoMo Error: ${response.data?.message || "Không có phản hồi"} (code: ${
      response.data?.resultCode
    })`
  );
};

const handleWalletReturn = async (query) => {
  const { orderId, resultCode } = query;

  if (!orderId || !resultCode) {
    throw new Error("Thiếu tham số xác thực MoMo");
  }

  const transaction = await transactionRepository.getTransactionsByRef(orderId);
  if (!transaction) throw new Error("Không tìm thấy giao dịch");

  if (transaction.status !== "pending") {
    return {
      status: "already_processed",
      transactionId: transaction._id,
      amount: transaction.amount,
    };
  }

  const status = resultCode === "0" ? "paid" : "failed";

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
    await transactionRepository.updateTransaction(transaction._id, {
      status: "failed",
    });

    return {
      status: "failed",
      transactionId: transaction._id,
      amount: transaction.amount,
    };
  }
};

module.exports = {
  createPayment,
  processMomoReturn,
  createWalletDeposit,
  handleWalletReturn,
};
