const BookingModel = require("../models/booking.model.js");
const Car = require('../models/car.model.js')
const Owner = require('../models/owner.model.js');
const carRepository = require("../repositories/car.repository.js");
const paymentRepo = require("../repositories/payment.repository.js");

const bookingService = require('../services/booking.service.js');
const { PaymentStatus, CarStatus } = require("../utils/EnumCode.js");

const getAllBookings = async (req, res) => {
    try {
        const bookings = await BookingModel.find();
        if (bookings.length > 0) {
            return res.status(200).json({
                message: "Get All Successfully",
                data: bookings
            });
        }
        return res.status(404).json({ message: "Not found" });
    }
    catch (err) {
        return res.status(500).json(err.message);
    }
}

const getBookingById = async (req, res) => {
    try {
        const id = req.params.id;
        const booking = await BookingModel.findById(id);
        if (!booking) {
            return res.status(404).json({ message: "Booking not found" });
        }
        return res.status(200).json({
            message: "Get Booking Detail Successfully",
            data: booking
        });
    }
    catch (err) {
        return res.status(500).json(err.message);
    }
}
const getBookingByUserId = async (req, res) => {
    try {
        const id = req.params.id;
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 6;
        const skip = (page - 1) * limit;

        const { status } = req.query;

        // 👉 Tạo điều kiện filter động
        const filter = { user: id };
        if (status) {
            filter.status = status;
        }

        // 👉 Đếm tổng số kết quả với filter
        const total = await BookingModel.countDocuments(filter);

        // 👉 Tìm dữ liệu phân trang có sắp xếp
        const bookings = await BookingModel.find(filter).populate('car')
            .skip(skip)
            .limit(limit)
            .sort({ createdAt: -1 });
        return res.status(200).json({
            message: "Get User's Bookings with Pagination and Status Filter Successfully",
            currentPage: page,
            totalPages: Math.ceil(total / limit),
            totalItems: total,
            data: bookings
        });
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};

const cancelBooking = async (req, res) => {
    try {
        const bookingId = req.params.id;

        const updatedBooking = await BookingModel.findByIdAndUpdate(
            bookingId,
            { status: "cancelled" },
            { new: true }
        );

        if (!updatedBooking) {
            return res.status(404).json({ message: "Booking not found" });
        }

        return res.status(200).json({
            message: "Booking cancelled successfully",
            data: updatedBooking
        });
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};
const cancelBookingAndRefund = async (req, res) => {
    try {
        const bookingId = req.params.id;

        const updatedBooking = await bookingService.handleCancelBookingAndRefund(req);

        if (!updatedBooking) {
            return res.status(404).json({ message: "Booking not found" });
        }

        return res.status(200).json({
            message: "Booking cancelled successfully",
            data: updatedBooking
        });
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};

const updateBooking = async (req, res) => {
    try {
        const id = req.params.id;
        const { driverInfo } = req.body;

        const updated = await BookingModel.findByIdAndUpdate(
            id,
            { driverInfo },
            { new: true }
        );

        if (!updated) return res.status(404).json({ message: "Booking not found" });

        return res.status(200).json({ message: "Booking updated", data: updated });
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};

const getBookingOfOwner = async (req, res) => {
    try {
        const { id } = req.params;
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 6;
        const skip = (page - 1) * limit;
        const status = req.query.status;
        const car = req.query.car;

        const responseData = await bookingService.getBookingOfOwner(id, page, limit, skip, status, car)

        return res.status(200).json({
            returnCode: 0,
            message: "",
            data: responseData
        })

    } catch (error) {
        return res.status(500).json({
            returnCode: 1,
            message: error.message
        });
    }
}

const updateBookingStatus = async (req, res) => {
    try {
        const status = req.body.status;
        const bookingId = req.params.id;
        const payment = await paymentRepo.findPaymentByFilter({ booking: bookingId });
        if(payment.status === PaymentStatus.FAILED || payment.status === PaymentStatus.PENDING){
            throw new Error("Thanh toán bị lỗi hoặc chưa hoàn thành, không thể thực hiện hành động");
        }
        const updatedBooking = await bookingService.updateBookingStatus(req, status);
        if (updateBooking) {
            return res.status(200).json({
                returnCode: 0,
                message: "Update booking successfully",
                data: updatedBooking
            })
        } else {
            throw new Error("Some error has occur")
        }
    } catch (error) {
        return res.status(500).json({
            returnCode: 1,
            message: error.message
        });
    }
}

module.exports = {
    getAllBookings,
    getBookingByUserId,
    cancelBooking,
    updateBooking,
    getBookingById,
    getBookingOfOwner,
    cancelBookingAndRefund,
    updateBookingStatus
};
