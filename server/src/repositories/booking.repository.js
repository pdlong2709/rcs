const Booking = require("../models/booking.model.js");
const Transaction = require("../models/transaction.model.js");
const User = require("../models/users.model.js");

const bookingRepo = {
  countTotalBooking: async (filter) => {
    try {
      const total = await Booking.countDocuments(filter);
      return total;
    } catch (error) {
      throw new Error(error.message);
    }
  },

  /** */
  getBookingOfOwner: async (filter, skip, limit) => {
    try {
      const bookings = await Booking.find(filter)
        .populate("car")
        .skip(skip)
        .limit(limit)
        .sort({ startDate: -1 })
        .lean(); // chuyển data trả về là js object thay vì mongoose document
      return bookings;
    } catch (error) {
      throw new Error(error.message);
    }
  },

  getBookingFilter: async (filter) => {
    try {
      const bookings = await Booking.find(filter);
      return bookings;
    } catch (error) {
      throw new Error(error.message);
    }
  },

  getBookingList: async (carsIdList, year) => {
    try {
      const bookingList = await Booking.aggregate([
        {
          $match: {
            car: { $in: carsIdList }, // lấy booking của car match với id list
            $expr: {
              $eq: [{ $year: "$startDate" }, year], // lấy booking có startDate trong năm đã cho
            },
          },
        },
        {
          $group: {
            _id: { $month: "$startDate" }, // nhóm các booking chung tháng lại
            rental: { $sum: 1 }, // đếm số booking của tháng
          },
        },
      ]);
      return bookingList;
    } catch (error) {
      throw new Error(error.message);
    }
  },

  /** owner/user cancelled their booking
   * bookingId: _id of Booking need to cancel
   */
  cancelBooking: async (bookingId) => {
    try {
      const updatedBooking = Booking.findByIdAndUpdate(bookingId, {
        status: BookingStatus.CANCELLED,
      });
      return updatedBooking;
    } catch (error) {
      throw new Error(error.message);
    }
  },

  createBooking: async (bookingData) => {
    const newBooking = new Booking(bookingData);
    return await newBooking.save();
  },

  findBookingById: async (bookingId) => {
    return await Booking.findById(bookingId);
  },

  findBookingByTransactionRef: async (transactionRef) => {
    return await Booking.findOne({ transactionRef });
  },

  updateBookingStatus: async (bookingId, status) => {
    return await Booking.findByIdAndUpdate(
      bookingId,
      { status },
      { new: true }
    );
  },

  updateBookingTransactionRef: async (bookingId, transactionRef) => {
    return await Booking.findByIdAndUpdate(
      bookingId,
      { transactionRef },
      { new: true }
    );
  },

  /////////

  createTransaction: async (data) => {
    const transaction = new Transaction(data);
    return await transaction.save();
  },

  findTransactionByRef: async (ref) => {
    return await Transaction.findOne({ transactionRef: ref });
  },

  updateTransaction: async (transactionId, update) => {
    return await Transaction.findByIdAndUpdate(transactionId, update, {
      new: true,
    });
  },

  updateUserWallet: async (userId, amount) => {
    return await User.findByIdAndUpdate(
      userId,
      { $inc: { wallet: amount } },
      { new: true }
    );
  },

  getUserById: async (userId) => {
    return await User.findById(userId);
  },
};

module.exports = bookingRepo;
