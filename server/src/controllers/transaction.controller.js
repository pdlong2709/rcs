const transactionService = require("../services/transaction.service");

module.exports = {
  getAllTransactionsByRef: async (req, res) => {
    try {
      const { transactionRef } = req.params;
      const transactions = await transactionService.getAllTransactionsByRef(
        transactionRef
      );
      return res.status(200).json({
        message: "Transactions retrieved successfully",
        data: transactions,
      });
    } catch (error) {
      return res.status(400).json({
        message: error.message || "Error retrieving transactions",
      });
    }
  },
};

// const Transaction = require("../models/transaction.model.js");

// const getAllTransactionsByRef = async (req, res) => {
//   try {
//     const transactionRef = req.params.transactionRef;
//     const transactions = await Transaction.find({transactionRef: transactionRef});
//     if(!transactions){
//         return res.status(400).json({message: "Not found!"})
//     }
//     res
//       .status(200)
//       .json({ message: "Transactions retrieved successfully", data: transactions });
//   } catch (error) {
//     res.status(500).json({ message: "Error retrieving transactions", error });
//   }
// };

// module.exports = {
//   getAllTransactionsByRef,

// };
