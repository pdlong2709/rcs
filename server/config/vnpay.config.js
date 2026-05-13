const crypto = require("crypto");

const VNPayConfig = {
  vnp_PayUrl: "https://sandbox.vnpayment.vn/paymentv2/vpcpay.html",
  vnp_ReturnUrl: "http://localhost:9999/payments/vnpay-return",
  vnp_ReturnWalletUrl: "http://localhost:9999/payments/vnpay-return-wallet",
  vnp_TmnCode: "OE7APJBX",
  vnp_HashSecret: "1GV9P3PDGUD0OHZ4JFYJ5NSYJ31SPQNA",
  vnp_ApiUrl: "https://sandbox.vnpayment.vn/merchant_webapi/api/transaction",

  getRandomNumber: (len) => {
    if (!len || len <= 0) throw new Error("Length must be positive number");
    const chars = "0123456789";
    let result = "";
    for (let i = 0; i < len; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  },

  hmacSHA512: (key, data) => {
    if (!key || !data) {
      throw new Error("Key and data cannot be null");
    }
    try {
      const hmac = crypto.createHmac("sha512", key);
      hmac.update(data);
      return hmac.digest("hex");
    } catch (error) {
      console.error("Error in hmacSHA512:", error);
      throw error;
    }
  },

  sortObject: (obj) => {
    if (!obj || typeof obj !== "object") {
      throw new Error("Input must be an object");
    }
    const sorted = {};
    const keys = Object.keys(obj).sort();
    for (let key of keys) {
      sorted[key] = obj[key];
    }
    return sorted;
  },

  generateVNPayUrl: function (params) {
    if (!params || typeof params !== "object") {
      throw new Error("Params must be an object");
    }

    const sortedParams = this.sortObject(params);
    const signData = new URLSearchParams(sortedParams).toString();
    const secureHash = this.hmacSHA512(this.vnp_HashSecret, signData);

    sortedParams.vnp_SecureHash = secureHash;
    return `${this.vnp_PayUrl}?${new URLSearchParams(sortedParams).toString()}`;
  },
};

module.exports = VNPayConfig;
