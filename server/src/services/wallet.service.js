const bookingRepository = require("../repositories/booking.repository");
const transactionRepository = require("../repositories/transaction.repository");
const userRepository = require("../repositories/user.repository");

const getRandomNumber = (len) => {
  const chars = "0123456789";
  let result = "";
  for (let i = 0; i < len; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

const createWalletTransaction = async (data) => {
  const {
    userId,
    carId,
    startDate,
    endDate,
    driverInfo,
    paymentMethod,
    amount,
    pickupLocation,
  } = data;

  const requiredFields = {
    userId: "Thiếu ID người dùng",
    carId: "Thiếu ID xe",
    startDate: "Thiếu ngày bắt đầu thuê",
    endDate: "Thiếu ngày kết thúc thuê",
    driverInfo: "Thiếu thông tin tài xế",
    paymentMethod: "Thiếu phương thức thanh toán",
    pickupLocation: "Thiếu địa điểm nhận xe",
  };

  for (const [field, errorMessage] of Object.entries(requiredFields)) {
    if (!data[field]) {
      throw new Error(errorMessage);
    }
  }

  const user = await userRepository.getUserById(userId);
  if (user.wallet < amount) {
    throw new Error("Số dư không đủ để thanh toán");
  }

  const transactionRef = getRandomNumber(8);

  await userRepository.updateUserById(userId, {
    wallet: user.wallet - amount,
  });

  const booking = await bookingRepository.createBooking({
    user: userId,
    car: carId,
    startDate,
    endDate,
    driverInfo,
    paymentMethod,
    amount,
    pickupLocation,
    status: "paid",
    transactionRef,
  });

  return {
    bookingId: booking._id,
    transactionRef,
    amount,
  };
};


module.exports = { createWalletTransaction };
