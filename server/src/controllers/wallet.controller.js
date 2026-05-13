const walletService = require("../services/wallet.service");

const createPaymentWallet = async (req, res) => {
  try {
    const result = await walletService.createWalletTransaction(req.body);
    res.json({
      code: "00",
      message: "Thanh toán thành công",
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


module.exports = { createPaymentWallet };
