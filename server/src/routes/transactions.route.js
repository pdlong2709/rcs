const express = require('express');
const { getAllTransactionsByRef } = require('../controllers/transaction.controller.js');
const bodyParser = require('body-parser');

const transactionRouter = express.Router();
transactionRouter.use(bodyParser.json());


transactionRouter.get('/by-ref/:transactionRef', getAllTransactionsByRef);


module.exports = transactionRouter;
