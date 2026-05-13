const Feedback = require("../models/feedback.model.js");

const findAll = async () => {
  return await Feedback.find().populate("car").populate("user");
};

const findByCarId = async (carId) => {
  return await Feedback.find({ car: carId }).populate("car").populate("user");
};

const findByUserId = async (userId) => {
  return await Feedback.find({ user: userId }).populate("car").populate("user");
};

const findThreeLatest = async () => {
  return await Feedback.find()
    .sort({ dateTime: -1 })
    .limit(3)
    .populate("car")
    .populate("user");
};

const create = async (feedbackData) => {
  const newFeedback = new Feedback(feedbackData);
  return await newFeedback.save();
};

const update = async (id, updateData) => {
  return await Feedback.findByIdAndUpdate(id, updateData, { new: true })
    .populate("car")
    .populate("user");
};

const getFeedbackAverageRate = async (carsIdList) => {
  try {
    const rating = await Feedback.aggregate([
      { $match: { car: { $in: carsIdList } } },
      { $group: { _id: null, avgRating: { $avg: '$rating' } } } // group all match feedback and calculate average rating
    ]);
    return rating;
  } catch (error) {
    throw new Error(error.message);
  }
}

module.exports = {
  findAll,
  findByCarId,
  findByUserId,
  findThreeLatest,
  create,
  update,
  getFeedbackAverageRate
};