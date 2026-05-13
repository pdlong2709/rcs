const User = require('../models/users.model');

module.exports = {
  getAllUsers: async () => {
    return await User.find();
  },

  getUserById: async (userId) => {
    return await User.findById(userId);
  },

  updateCode: async(userId, code) => {
    return await User.findByIdAndUpdate(userId, {verifyCode: code}, {new: true})
  },

  getUserByUsername: async (username) => {
    return await User.findOne({ username });
  },

  getUserByEmailOrUsername: async (email, username) => {
    return await User.findOne({ $or: [{ email }, { username }] }).select("-password");
  },

  createUser: async (userData) => {
    return await User.create(userData);
  },

  updateUserById: async (userId, dataToUpdate) => {
    return await User.findByIdAndUpdate(userId, dataToUpdate, { new: true });
  },

  countUsers: async (filter) => {
    return await User.countDocuments(filter);
  },

  getUsersWithPagination: async (filter, skip, limit) => {
    return await User.find(filter).skip(skip).limit(limit);
  }
};
