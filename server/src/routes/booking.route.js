const express = require('express');
const { getAllBookings, getBookingByUserId, cancelBooking,
    updateBooking, getBookingById, getBookingOfOwner,
    cancelBookingAndRefund, updateBookingStatus } = require('../controllers/booking.controller.js');
const bodyParser = require('body-parser');
const { verifyToken } = require('../middleware/authorization.js');

const bookingRouter = express.Router();
bookingRouter.use(bodyParser.json());

bookingRouter.get('/', getAllBookings);
bookingRouter.get('/booking/:id', getBookingById);
bookingRouter.get('/:id', getBookingByUserId);
bookingRouter.get('/owner/:id', getBookingOfOwner);
bookingRouter.put('/:id/cancel', cancelBooking);
bookingRouter.put('/:id/cancelRefund', verifyToken, cancelBookingAndRefund);
bookingRouter.put('/:id', updateBooking);
bookingRouter.put('/:id/confirm', updateBookingStatus);
bookingRouter.put('/:id/complete', updateBookingStatus);
module.exports = bookingRouter;
