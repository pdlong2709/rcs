const ownerRepo = require('../repositories/owner.repository');
const bookingRepo = require('../repositories/booking.repository');
const paymentRepo = require('../repositories/payment.repository');
const userRepo = require('../repositories/user.repository');
const VNPAYService = require('./vnpay.service');
const { CarStatus, BookingStatus } = require('../utils/EnumCode');
const carRepository = require('../repositories/car.repository');

const bookingService = {
    getBookingOfOwner: async (userId, page, limit, skip, status, car) => {
        try {
            // get list user car
            const carsIdList = await ownerRepo.getCarIdListOwner(userId);

            // tạo filter
            const filter = {};
            if (carsIdList.length > 0) {
                filter.car = { $in: carsIdList }
            }
            if (status) {
                filter.status = status;
            }
            if (car) {
                filter.car = car
            }

            // đếm số booking theo filter 
            const total = await bookingRepo.countTotalBooking(filter);

            // find booking theo filter và phân trang
            const bookings = await bookingRepo.getBookingOfOwner(filter, skip, limit);

            const formatter = Intl.DateTimeFormat('vi-VN', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric'
            })

            const formatedBookings = bookings.map(booking => ({
                ...booking,
                startDate: formatter.format(booking.startDate),
                endDate: formatter.format(booking.endDate),
            }))

            const responseData = {
                bookings: formatedBookings,
                currentPage: page,
                totalPages: Math.ceil(total / limit),
                totalItem: total
            }

            return responseData;
        } catch (error) {
            throw new Error(error.message);
        }
    },

    cancelBookingByOwner: async (bookingId) => {
        try {

        } catch (error) {
            throw new Error(error.message);
        }
    },
    handleCancelBookingAndRefund: async (req) => {
        try {
            const bookingId = req.params.id;
            const userId = req.UserID;

            const booking = await bookingRepo.findBookingById(bookingId);
            if(booking.status == BookingStatus.CANCELLED || 
                booking.status == BookingStatus.COMPLETED || 
                booking.status == BookingStatus.FAILED
            ){
                throw new Error("Không thể cancel booking khi trong trạng thái cancel, completed hoặc failed")
            }
            const user = await userRepo.getUserById(userId);

            console.log('booking', booking)
            const paymentFilter = {
                booking: bookingId
            }

            const payment = await paymentRepo.findPaymentByFilter(paymentFilter);

            if (booking && payment) {
                const param = {
                    vnp_TxnRef: booking.transactionRef, // lấy trong db
                    vnp_TransactionDate: payment[0].vnp_CreateDate, // lấy trong db, tương ứng vnp_CreateDate khi create payment
                    vnp_CreateBy: bookingId, // userId hoặc tương tự
                    amount: payment[0].amount,
                    startDate: booking.startDate,
                    paymentId: payment[0]._id,
                    userRole: user.role
                }
                const response = await VNPAYService.handleVNPayRefund(param, req);

                //update booking to cancel
                const updatedBooking = await bookingRepo.updateBookingStatus(bookingId, 'cancelled');
                return updatedBooking;
            } else {
                throw new Error('Cannot find booking or payment');
            }
        } catch (error) {
            throw error
        }
    },

    updateBookingStatus: async (req, status) => {
        try {
            const bookingId = req.params.id;
            const updatedBooking = await bookingRepo.updateBookingStatus(bookingId, status);

            // update carStatus
            let carStatus = CarStatus.PENDING;
            switch (status) {
                // owner xác nhận, chuyển trạng thái car sang active
                case BookingStatus.CONFIRMED:
                    carStatus = CarStatus.AVAILABLE;
                    break;
                // owner xác nhận trả xe, chuyển trạng thái car sang inactive
                case BookingStatus.COMPLETED:
                    carStatus = CarStatus.MAINTENANCE;
                    break;

                default:
                    break;
            }
            await carRepository.update(updatedBooking.car, { status: carStatus });
            return updatedBooking
        } catch (error) {
            throw error
        }
    },
}

module.exports = bookingService