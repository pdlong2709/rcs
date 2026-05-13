const express= require('express');

const bookingRouter=require('./booking.route.js');
const carRouter=require('./car.route.js');
const feedbackRouter= require('./feedback.route.js');
const ownerRouter= require('./owner.route.js');
const userRouter=require('./user.route.js');
const paymentRouter=require('./payment.route.js');
const momoRouter=require('./momo.route.js');
const transactionRouter=require('./transactions.route.js');
const walletRouter=require('./wallet.route.js');

const router =express.Router();

router.use('/cars',carRouter);
router.use('/bookings',bookingRouter);
router.use('/users',userRouter);
router.use('/feedbacks',feedbackRouter);
router.use('/owners',ownerRouter);
router.use('/payments', paymentRouter);
router.use('/momo', momoRouter);
router.use('/transactions', transactionRouter);
router.use('/wallets', walletRouter);

module.exports= router;
