const feedbackService = require("../services/feedback.service.js");
const mongoose = require('mongoose');

const getAllFeedback = async (req, res) => {
  try {
    const feedback = await feedbackService.getAllFeedback();
    return feedback 
      ? res.status(200).json(feedback)
      : res.status(404).json({ message: "Not found" });
  } catch (err) {
    return res.status(500).json();
  }
};

const getAllFeedbackByCarId = async (req, res) => {
  try {
    const { carId } = req.params;
    const feedback = await feedbackService.getAllFeedbackByCarId(carId);
    return feedback
      ? res.status(200).json({ message: "get successfully", data: feedback })
      : res.status(404).json({ message: "Not found", data: feedback });
  } catch (err) {
    return res.status(500).json(err.message);
  }
};

const getAllFeedbackByUserId = async (req, res) => {
  try {
    const { userId } = req.params;
    const feedback = await feedbackService.getAllFeedbackByUserId(userId);
    return feedback
      ? res.status(200).json({ message: "get successfully", data: feedback })
      : res.status(404).json({ message: "Not found", data: feedback });
  } catch (err) {
    return res.status(500).json(err.message);
  }
};

const getThreeLatestFeedback = async (req, res) => {
  try {
    const feedback = await feedbackService.getThreeLatestFeedback();
    return feedback
      ? res.status(200).json(feedback)
      : res.status(404).json({ message: "Not found" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Internal server error" });
  }
};

const createFeedback = async (req, res) => {
  try {
    const { rating, content, car, user } = req.body;

    if (!rating || !car || !user) {
      return res.status(400).json({ message: "Missing required fields: rating, car, or user" });
    }

    if (!mongoose.Types.ObjectId.isValid(car) || !mongoose.Types.ObjectId.isValid(user)) {
      return res.status(400).json({ message: "Invalid car or user ID format" });
    }

    const savedFeedback = await feedbackService.createFeedback({ rating, content, car, user });

    return res.status(201).json({
      message: "Feedback created successfully",
      data: savedFeedback
    });
  } catch (err) {
    console.error("Error creating feedback:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

const editFeedback = async (req, res) => {
  try {
    const { id } = req.params;
    const { rating, content } = req.body;

    if (rating === undefined || content === undefined) {
      return res.status(400).json({ message: "Missing required fields: rating or content" });
    }

    const updatedFeedback = await feedbackService.editFeedback(id, { rating, content });

    if (!updatedFeedback) {
      return res.status(404).json({ message: "Feedback not found" });
    }

    return res.status(200).json({
      message: "Feedback updated successfully",
      data: updatedFeedback
    });
  } catch (err) {
    console.error("Error updating feedback:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

module.exports = {
  getAllFeedback,
  getAllFeedbackByCarId,
  getThreeLatestFeedback,
  createFeedback,
  editFeedback,
  getAllFeedbackByUserId
};



// const Feedback = require("../models/feedback.model.js");
// const Car = require("../models/car.model.js");
// const User = require("../models/users.model.js");
// const mongoose = require('mongoose')

// const getAllFeedback = async (req, res) => {
//   try {
//     const feedback = await Feedback.find().populate("car").populate("user");
//     if (feedback.length > 0) {
//       return res.status(200).json(feedback);
//     }
//     return res.status(404).json({ message: "Not found" });
//   } catch (err) {
//     return res.status(500).json();
//   }
// };

// const getAllFeedbackByCarId = async (req, res) => {
//   try {
//     const {carId} = req.params;
//     const feedback = await Feedback.find({ car: carId })
//       .populate("car").populate("user");
//     if (feedback.length > 0) {
//       return res
//         .status(200)
//         .json({ message: "get successfully", data: feedback });
//     }
//     return res
//       .status(404)
//       .json({ message: "Not found", data: feedback});
//   } catch (err) {
//     return res.status(500).json(err.message);
//   }
// };
// const getAllFeedbackByUserId = async (req, res) => {
//   try {
//     const { userId } = req.params;
//     const feedback = await Feedback.find({ user: userId })
//       .populate("car")
//       .populate("user");
//     if (feedback.length > 0) {
//       return res
//         .status(200)
//         .json({ message: "get successfully", data: feedback });
//     }
//     return res
//       .status(404)
//       .json({ message: "Not found", data: feedback, caid: carId });
//   } catch (err) {
//     return res.status(500).json(err.message);
//   }
// };
// const getThreeLatestFeedback = async (req, res) => {
//   try {
//     const feedback = await Feedback.find()
//       .sort({ dateTime: -1 })
//       .limit(3)
//       .populate("car")
//       .populate("user");

//     if (feedback.length > 0) {
//       return res.status(200).json(feedback);
//     }
//     return res.status(404).json({ message: "Not found" });
//   } catch (err) {
//     console.error(err);
//     return res.status(500).json({ message: "Internal server error" });
//   }
// };

// const createFeedback = async (req, res) => {
//   try {
//     const { rating, content, car, user } = req.body;

//     // Kiểm tra dữ liệu bắt buộc
//     if (!rating || !car || !user) {
//       return res.status(400).json({ message: "Missing required fields: rating, car, or user" });
//     }

//     // Kiểm tra định dạng ObjectId
//     if (!mongoose.Types.ObjectId.isValid(car) || !mongoose.Types.ObjectId.isValid(user)) {
//       return res.status(400).json({ message: "Invalid car or user ID format" });
//     }

//     // Tạo mới feedback
//     const newFeedback = new Feedback({
//       rating,
//       content,
//       car,
//       user
//     });

//     const savedFeedback = await newFeedback.save();

//     return res.status(201).json({
//       message: "Feedback created successfully",
//       data: savedFeedback
//     });

//   } catch (err) {
//     console.error("Error creating feedback:", err);
//     return res.status(500).json({ message: "Server error", error: err.message });
//   }
// };

// const editFeedback = async(req,res) =>{
//   try {
//     const { id } = req.params;
//     const { rating, content } = req.body;

//     // Kiểm tra dữ liệu bắt buộc
//     if (rating === undefined || content === undefined) {
//       return res.status(400).json({ message: "Missing required fields: rating or content" });
//     }

//     // Cập nhật feedback
//     const updatedFeedback = await Feedback.findByIdAndUpdate(
//       id,
//       { rating, content },
//       { new: true }
//     ).populate("car").populate("user");

//     if (!updatedFeedback) {
//       return res.status(404).json({ message: "Feedback not found" });
//     }

//     return res.status(200).json({
//       message: "Feedback updated successfully",
//       data: updatedFeedback
//     });

//   } catch (err) {
//     console.error("Error updating feedback:", err);
//     return res.status(500).json({ message: "Server error", error: err.message });
//   }
// }
// module.exports = {
//   getAllFeedback,
//   getAllFeedbackByCarId,
//   getThreeLatestFeedback,
//   createFeedback,
//   editFeedback,
//   getAllFeedbackByUserId
// };
