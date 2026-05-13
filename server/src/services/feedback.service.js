const feedbackRepository = require("../repositories/feedback.repository.js");

const getAllFeedback = async () => {
  const feedback = await feedbackRepository.findAll();
  return feedback.length > 0 ? feedback : null;
};

const getAllFeedbackByCarId = async (carId) => {
  const feedback = await feedbackRepository.findByCarId(carId);
  return feedback.length > 0 ? feedback : null;
};

const getAllFeedbackByUserId = async (userId) => {
  const feedback = await feedbackRepository.findByUserId(userId);
  return feedback.length > 0 ? feedback : null;
};

const getThreeLatestFeedback = async () => {
  const feedback = await feedbackRepository.findThreeLatest();
  return feedback.length > 0 ? feedback : null;
};

const createFeedback = async (feedbackData) => {
  return await feedbackRepository.create(feedbackData);
};

const editFeedback = async (id, updateData) => {
  return await feedbackRepository.update(id, updateData);
};

module.exports = {
  getAllFeedback,
  getAllFeedbackByCarId,
  getAllFeedbackByUserId,
  getThreeLatestFeedback,
  createFeedback,
  editFeedback
};