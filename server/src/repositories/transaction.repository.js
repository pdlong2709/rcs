const Transaction = require("../models/transaction.model");

module.exports = {
  getTransactionsByRef: async (transactionRef) => {
    return await Transaction.findOne({ transactionRef });
  },

  updateTransaction: async (transactionId, update) => {
    return await Transaction.findByIdAndUpdate(transactionId, update, {
      new: true,
    });
  },
};
