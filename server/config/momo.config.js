const crypto = require("crypto");

const momoConfig = {
  partnerCode: "MOMO",
  accessKey: "F8BBA842ECF85",
  secretKey: "K951B6PE1waDMi640xX08PD3vg6EkVlz",
  apiUrl: "https://test-payment.momo.vn/v2/gateway/api/create",
  returnUrl: "http://localhost:9999/momo/momo-return",
  returnWalletUrl: "http://localhost:9999/momo/momo-wallet-return",
  notifyUrl: "http://localhost:9999/payments/momo_ipn",

  getRandomNumber: (len) => {
    if (!len || len <= 0) throw new Error("Length must be positive number");
    const chars = "0123456789";
    let result = "";
    for (let i = 0; i < len; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  },

  generateSignature: function (data) {
    const rawSignature =
      `accessKey=${data.accessKey}` +
      `&amount=${data.amount}` +
      `&extraData=${data.extraData}` +
      `&ipnUrl=${data.ipnUrl}` +
      `&orderId=${data.orderId}` +
      `&orderInfo=${data.orderInfo}` +
      `&partnerCode=${data.partnerCode}` +
      `&redirectUrl=${data.redirectUrl}` +
      `&requestId=${data.requestId}` +
      `&requestType=${data.requestType}`;

    return crypto
      .createHmac("sha256", this.secretKey)
      .update(rawSignature)
      .digest("hex");
  },
};

module.exports = momoConfig;
