const Owner = require('../models/owner.model');
const User = require("../models/users.model");
const Booking = require("../models/booking.model.js");
const Car = require("../models/car.model");
const Payment = require('../models/payment.model.js');
const Feedback = require('../models/feedback.model.js');
const { formatDate } = require('../utils/validation.js');
const ownerService = require('../services/owner.service.js')

const mongoose = require('mongoose');

const getAllOwner = async (req, res) => {
    try {
        const owners = await Owner.find();
        if (owners.length > 0) {
            return res.status(200).json({
                message: 'get all owners successfully',
                data: owners
            });
        } else {
            return res.status(400).json({
                message: "Not found owner"
            })
        }

    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
}

// get basic statistic such as: total number of rental, revenue, rating, cars
const getBasicStatistic = async (req, res) => {
    try {
        const userId = req.UserID || req.params.id;
        const dataResponse = await ownerService.getBasicStatistic(userId)
        return res.status(200).json(dataResponse)
    } catch (error) {
        return res.status(500).json({
            returnCode: 1,
            message: error.message
        })
    }
}


const getAllRevenueByMonthInYear = async (req, res) => {
    try {
        const userId = req.UserID || req.params.id;

        const responseData = await ownerService.getAllRevenueByMonthInYear(userId);

        return res.status(200).json(responseData);
    } catch (error) {
        return res.status(500).json({
            returnCode: 1,
            message: error.message
        })
    }
}

const getAllBookingByMonthInYear = async (req, res) => {
    try {
        const userId = req.UserID || req.params.id;
        const responseData = await ownerService.getAllBookingByMonthInYear(userId);
        return res.status(200).json(responseData);

    } catch (error) {
        return res.status(500).json({
            returnCode: 1,
            message: error.message
        })
    }
}

const getTopBooking = async (req, res) => {
    try {
        const userId = req?.UserID || req.params.id;

        const responseData = await ownerService.getTopBooking(userId);

        return res.status(200).json(responseData);
    } catch (error) {
        return res.status(500).json({
            returnCode: 1,
            message: error.message
        })
    }
}

const getCarOfOwner = async (req, res) => {
    try {
        const userId = req?.UserID || req.params.id;
        const responseData = await ownerService.getCarOfOwner(userId);
        return res.status(200).json(responseData)
    } catch (error) {
        return res.status(500).json({
            returnCode: 1,
            message: error.message
        })
    }
}

module.exports = {
    getAllOwner,
    getAllRevenueByMonthInYear,
    getBasicStatistic,
    getAllBookingByMonthInYear,
    getTopBooking,
    getCarOfOwner
}