const express = require('express');
const { verifyToken } = require('../middleware/authorization.js');
const { createPayment, momoReturn, createWalletDeposit, handleMomoReturnWallet } = require('../controllers/momo.controller.js');
const bodyParser = require('body-parser');

const momoRouter = express.Router();
momoRouter.use(bodyParser.json());

momoRouter.post('/create', verifyToken, createPayment);
momoRouter.get('/momo-return', momoReturn);
momoRouter.post('/create-momo-wallet', createWalletDeposit);
momoRouter.get('/momo-wallet-return', handleMomoReturnWallet);

module.exports = momoRouter;