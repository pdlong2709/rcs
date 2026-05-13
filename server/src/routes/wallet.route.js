const express = require('express');
const { verifyToken } = require('../middleware/authorization.js');
const { createPaymentWallet } = require('../controllers/wallet.controller.js');
const bodyParser = require('body-parser');

const walletRouter = express.Router();
walletRouter.use(bodyParser.json());

walletRouter.post('/create', verifyToken, createPaymentWallet);


module.exports = walletRouter;