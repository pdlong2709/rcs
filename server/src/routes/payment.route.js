const express = require('express');
const { verifyToken } = require('../middleware/authorization.js');
const { createPayment, vnpayReturn, createWalletDeposit, handleVNPayReturnWallet } = require('../controllers/vnpay.controller.js');
const bodyParser = require('body-parser');

const paymentRouter = express.Router();
paymentRouter.use(bodyParser.json());

paymentRouter.post('/create', verifyToken, createPayment);
paymentRouter.get('/vnpay-return', vnpayReturn);
paymentRouter.post('/create-wallet-deposit', createWalletDeposit);
paymentRouter.get('/vnpay-return-wallet', handleVNPayReturnWallet);

module.exports = paymentRouter;