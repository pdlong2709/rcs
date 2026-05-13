const transactionRepository = require("../repositories/transaction.repository");

module.exports = {
  getAllTransactionsByRef: async (transactionRef) => {
    const transactions = await transactionRepository.getTransactionsByRef(transactionRef);
    if (!transactions || transactions.length === 0) {
      throw new Error("Transactions not found");
    }
    return transactions;
  },
};
