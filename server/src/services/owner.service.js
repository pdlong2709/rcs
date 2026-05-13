const bookingRepo = require('../repositories/booking.repository.js');
const feedbackRepo = require('../repositories/feedback.repository.js');
const ownerRepo = require('../repositories/owner.repository.js');
const paymentRepo = require('../repositories/payment.repository.js');
const { formatDate } = require('../utils/validation.js');

const ownerService = {
    getBasicStatistic: async (userId) => {
        try {
            // get list ownership of user
            const carsIdList = await ownerRepo.getCarIdListOwner(userId);

            const dataResponse = {
                returnCode: 0,
                message: "",
                data: {
                    listCars: [],
                    numberBookings: [],
                    revenue: 0,
                    rating: 0
                }
            }

            if (carsIdList.length === 0) {
                return {
                    ...dataResponse,
                    returnCode: 1,
                } // or throw exception
            } else {

                const bookingFilter = {
                    car: { $in: carsIdList }
                }
                // get number rental all owner's cars in booking list => 
                const numberOfBookings = await bookingRepo.getBookingFilter(bookingFilter);
                const bookingIdList = numberOfBookings.map(book => book._id);

                // get list/total revenue of booking of car belong to owner with pre-define filter
                // const revenue = await Payment.find({booking: {$in: numberBookings.map(book => book._id)}});
                const matchFilter = { booking: { $in: bookingIdList } };
                const groupFilter = { _id: null, totalRevenue: { $sum: '$amount' } }
                const revenue = await paymentRepo.getTotalRevenue(matchFilter, groupFilter)

                // get average rating with repo build all filter
                const rating = await feedbackRepo.getFeedbackAverageRate(carsIdList);

                const fomatter = Intl.NumberFormat('vi-VN');
                const totalRevenue = revenue[0]?.totalRevenue.toLocaleString('vi-VN', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                })

                return {
                    ...dataResponse,
                    data: {
                        listCars: carsIdList.length,
                        numberBookings: bookingIdList.length,
                        revenue: fomatter.format(revenue[0]?.totalRevenue) || 0,
                        rating: rating[0]?.avgRating.toFixed(1) || '0'
                    }
                }
            }
        } catch (error) {
            throw new Error(error.message);
        }
    },

    getAllRevenueByMonthInYear: async (userId) => {
        try {
            const year = new Date().getFullYear();
            const responsedata = {
                returnCode: 0,
                message: "",
                data: []
            }
            // get list user car
            const carsIdList = await ownerRepo.getCarIdListOwner(userId);

            // sử dụng aggregate để lọc trong lúc query
            const revenueByMonth = await paymentRepo.getRevenueByMonthInYear(carsIdList, year);
            return {
                ...responsedata,
                data: revenueByMonth
            }
        } catch (error) {
            throw new Error(error.message);
        }
    },

    getAllBookingByMonthInYear: async (userId) => {
        try {
            const year = new Date().getFullYear();
            const responseData = {
                returnCode: 0,
                message: "",
                data: []
            }
            // get list user car
            const carsIdList = await ownerRepo.getCarIdListOwner(userId);

            if (carsIdList.length > 0) {
                const bookingList = await bookingRepo.getBookingList(carsIdList, year);
                return {
                    ...responseData,
                    data: bookingList
                }
            } else {
                return {
                    ...responseData,
                    returnCode: 1
                }
            }
        } catch (error) {
            throw new Error(error.message);
        }
    },

    getTopBooking: async (userId) => {
        try {

            const responseData = {
                returnCode: 0,
                message: "",
                data: []
            }
            // get list user car
            const carsIdList = await ownerRepo.getCarIdListOwner(userId);

            // const bookingList = await Booking.find({ car: { $in: carsIdList } })
            //     .populate({
            //         path: 'car'
            //     })
            //     .sort({ "startDate": -1 })
            //     .skip(0)
            //     .limit(3);

            const filter = { car: { $in: carsIdList } };
            const bookingList = await bookingRepo.getBookingOfOwner(filter, 0, 3);

            const returnData = bookingList.map(booking => ({
                car: booking.car.name,
                driver: booking.driverInfo,
                startDate: formatDate(booking.startDate),
                endDate: formatDate(booking.endDate),
                status: booking.status,
            }));

            return {
                ...responseData,
                data: returnData
            }
        } catch (error) {
            throw new Error(error.message);
        }
    },

    getCarOfOwner: async (userId) => {
        try {
            const carList = await ownerRepo.getCarByOwnerId(userId);
            const responseData = {
                returnCode: 0,
                message: "",
                data: carList,
            }
            return responseData;
        } catch (error) {
            throw new Error(error.message);
        }
    },
}

module.exports = ownerService