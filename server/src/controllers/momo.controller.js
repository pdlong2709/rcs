const paymentService = require("../services/momo.service");

const createPayment = async (req, res) => {
  try {
    const result = await paymentService.createPayment(req.body);
    res.json({
      code: "00",
      message: "success",
      data: result,
    });
  } catch (error) {
    console.error("Payment error:", error);
    res.status(500).json({
      code: "99",
      message: error.message || "Lỗi thanh toán",
    });
  }
};

const momoReturn = async (req, res) => {
  try {
    const result = await paymentService.processMomoReturn(req.query);
    const { status, bookingId, amount } = result;

    if (status === "paid") {
      return res.redirect(
        `http://localhost:3000/payment/momo-return?status=success&bookingId=${bookingId}&amount=${amount}`
      );
    } else {
      return res.redirect(
        `http://localhost:3000/payment/momo-return?status=fail&message=Thanh toán thất bại`
      );
    }
  } catch (error) {
    console.error("MoMo return error:", error);
    res.redirect(
      `http://localhost:3000/payment/momo-return?status=fail&message=${encodeURIComponent(
        error.message || "Xử lý thanh toán lỗi"
      )}`
    );
  }
};

const createWalletDeposit = async (req, res) => {
  try {
    const result = await paymentService.createWalletDeposit(req);
    res.status(200).json({ code: "00", message: "success", data: result });
  } catch (error) {
    console.error("MoMo Deposit Error:", error);
    res.status(400).json({ code: "99", message: error.message });
  }
};

const handleMomoReturnWallet = async (req, res) => {
  try {
    const result = await paymentService.handleWalletReturn(req.query);

    if (result.status === "paid") {
      return res.redirect(
        `http://localhost:3000/payment/momo-return-wallet?userId=${result.userId}&depositSuccess=true&amount=${result.amount}&transactionRef=${result.transactionRef}`
      );
    } 
  } catch (err) {
    console.error("Handle MoMo wallet return error", err);
  }
};

module.exports = {
  createPayment,
  momoReturn,
  createWalletDeposit,
  handleMomoReturnWallet,
};

// const momoConfig = require("../../config/momo.config");
// const Booking = require("../models/booking.model");
// const axios = require("axios");

// const createPayment = async (req, res) => {
//   try {
//     console.log("Received payment request:", req.body);

//     const paymentRequest = req.body;
//     const paymentMethod = paymentRequest.paymentMethod || "Momo";

//     if (!paymentRequest.amount || isNaN(paymentRequest.amount)) {
//       console.error("Invalid amount:", paymentRequest.amount);
//       return res.status(400).json({
//         code: "01",
//         message: "Amount must be a valid number",
//       });
//     }

//     const amount = Math.round(Number(paymentRequest.amount));
//     if (amount <= 0) {
//       console.error("Amount must be > 0:", amount);
//       return res.status(400).json({
//         code: "01",
//         message: "Amount must be greater than 0",
//       });
//     }

//     const requiredFields = ["userId", "carId", "startDate", "endDate"];
//     const missingFields = requiredFields.filter(
//       (field) => !paymentRequest[field]
//     );

//     if (missingFields.length > 0) {
//       console.error("Missing required fields:", missingFields);
//       return res.status(400).json({
//         code: "02",
//         message: `Missing required fields: ${missingFields.join(", ")}`,
//       });
//     }

//     const newBooking = new Booking({
//       user: paymentRequest.userId,
//       car: paymentRequest.carId,
//       startDate: new Date(paymentRequest.startDate),
//       endDate: new Date(paymentRequest.endDate),
//       driverInfo: paymentRequest.driverInfo || "No driver info",
//       paymentMethod: paymentMethod,
//       amount: amount,
//       status: "pending",
//     });

//     const savedBooking = await newBooking.save();
//     console.log("Booking saved:", savedBooking);

//     if (paymentMethod.toLowerCase() === "momo") {
//       const requestId = savedBooking._id.toString() + Date.now();
//       const orderId = requestId;

//       const momoData = {
//         partnerCode: momoConfig.partnerCode,
//         accessKey: momoConfig.accessKey,
//         requestId: requestId,
//         amount: amount.toString(),
//         orderId: orderId,
//         orderInfo: `Thanh toán đặt xe ${savedBooking._id}`,
//         redirectUrl: momoConfig.returnUrl,
//         ipnUrl: momoConfig.notifyUrl,
//         extraData: "",
//         requestType: "captureWallet",
//         lang: "vi",
//       };

//       momoData.signature = momoConfig.generateSignature(momoData);
//       console.log("Momo request data:", momoData);

//       const response = await axios.post(momoConfig.apiUrl, momoData, {
//         headers: {
//           "Content-Type": "application/json",
//         },
//         timeout: 10000,
//       });

//       console.log("Momo response:", response.data);

//       if (response.data && response.data.resultCode === 0) {
//         savedBooking.transactionRef = orderId;
//         await savedBooking.save();

//         return res.json({
//           code: "00",
//           message: "success",
//           data: {
//             paymentUrl: response.data.payUrl,
//             bookingId: savedBooking._id,
//             orderId: orderId,
//           },
//         });
//       } else {
//         const errorMsg = response.data
//           ? `Momo error: ${response.data.message} (code: ${response.data.resultCode})`
//           : "No response from payment gateway";
//         console.error("Momo payment failed:", errorMsg);
//         throw new Error(errorMsg);
//       }
//     } else {
//       throw new Error("Unsupported payment method");
//     }
//   } catch (error) {
//     console.error("Payment processing error:", error);
//     return res.status(500).json({
//       code: "99",
//       message: error.message || "Internal server error",
//       details: error.stack,
//     });
//   }
// };

// const momoReturn = async (req, res) => {
//   try {
//     const query = req.query;

//     if (!query.orderId || !query.resultCode) {
//       return res.status(400).json({
//         code: "97",
//         message: "Invalid parameters",
//       });
//     }

//     const booking = await Booking.findOne({ transactionRef: query.orderId });

//     if (!booking) {
//       return res.status(400).json({
//         code: "01",
//         message: "Booking not found",
//       });
//     }

//     if (query.resultCode === "0") {
//       booking.status = "completed";
//       await booking.save();

//       return res.redirect(
//         `http://localhost:3000/payment/success?` +
//           `bookingId=${booking._id}` +
//           `&vnp_Amount=${booking.totalPrice * 100}` +
//           `&vnp_ResponseCode=00`
//       );
//     } else {
//       booking.status = "failed";
//       await booking.save();

//       return res.redirect(
//         `http://localhost:3000/payment/failed?` +
//           `bookingId=${booking._id}` +
//           `&vnp_ResponseCode=${query.resultCode}` +
//           `&message=Payment failed with MoMo`
//       );
//     }
//   } catch (error) {
//     console.error("Error processing MoMo payment return:", error);
//     return res.status(500).json({
//       code: "99",
//       message: "Error processing payment",
//     });
//   }
// };
// module.exports = {
//   createPayment,
//   momoReturn,
// };
