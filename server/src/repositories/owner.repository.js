const Owner = require("../models/owner.model.js");

const ownerRepo = {
  getCarIdListOwner: async (userId) => {
    try {
      // get list user car
      const ownerList = await Owner.find({ user: userId });
      const carsIdList = ownerList.map((owner) => owner.car);

      return carsIdList;
    } catch (error) {
      throw new Error(error.message);
    }
  },

  getCarByOwnerId: async (userId) => {
    try {
      const carList = await Owner.find({ user: userId })
        .populate({
          path: "car",
          select: "_id name",
        })
        .select("car");
      return carList;
    } catch (error) {
      throw new Error(error.message);
    }
  },

  insertCarToOwner: async (userId, carId) => {
    try {
      const newOwner = await Owner.create({
        car: carId,
        user: userId,
        bankAccount: "123456789",
        taxCode: "TAX006",
      });
      return newOwner;
    } catch (error) {
      throw new Error(error.message);
    }
  },
};

module.exports = ownerRepo;
