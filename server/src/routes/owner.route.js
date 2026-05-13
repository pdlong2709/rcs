const express = require('express');
const ownerRouter = express.Router();
const { verifyToken } = require('../middleware/authorization');
const {
    getAllOwner,
    getAllRevenueByMonthInYear,
    getBasicStatistic,
    getAllBookingByMonthInYear,
    getTopBooking,
    getCarOfOwner
} = require('../controllers/owner.controller');

ownerRouter.get('/', getAllOwner);
ownerRouter.get('/getAllRevenue/:id', getAllRevenueByMonthInYear);
ownerRouter.get('/getBasicStatistic/:id', getBasicStatistic);
ownerRouter.get('/getAllBookingByMonthInYear/:id', getAllBookingByMonthInYear);
ownerRouter.get('/getTopBooking/:id', getTopBooking);
ownerRouter.get('/getCarOfOwner/:id', getCarOfOwner);

module.exports = ownerRouter;