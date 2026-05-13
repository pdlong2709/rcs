const paymentService = require("../services/vnpay.service");

module.exports = {
  createPayment: async (req, res) => {
    try {
      const data = await paymentService.createPayment(req);
      res.status(200).json({ code: "00", message: "success", data });
    } catch (err) {
      res.status(400).json({ code: "01", message: err.message });
    }
  },

  vnpayReturn: async (req, res) => {
    try {
      const result = await paymentService.handleVNPayReturn(req.query);

      if (result.status === "paid") {
        return res.redirect(
          `http://localhost:3000/payment/vnpay-return?status=success&bookingId=${result.bookingId}&amount=${result.vnp_Amount}`
        );
      } else {
        return res.redirect(
          `http://localhost:3000/payment/vnpay-return?status=failed&bookingId=${result.bookingId}`
        );
      }
    } catch (err) {
      return res.redirect(
        `http://localhost:3000/payment/vnpay-return?status=error&message=${encodeURIComponent(
          err.message
        )}`
      );
    }
  },

  createWalletDeposit: async (req, res) => {
    try {
      const data = await paymentService.createWalletDeposit(req);
      res.status(200).json({ code: "00", message: "success", data });
    } catch (err) {
      res.status(400).json({ code: "01", message: err.message });
    }
  },

  handleVNPayReturnWallet: async (req, res) => {
    try {
      const result = await paymentService.handleWalletReturn(req.query);

      if (result.status === "paid") {
        return res.redirect(
          `http://localhost:3000/payment/vnpay-return-wallet?userId=${result.userId}&depositSuccess=true&amount=${result.amount}&transactionRef=${result.transactionRef}`
        );
      }
    } catch (err) {
      console.error("Handle wallet return error", err);
    }
  },
};
