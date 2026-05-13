const Car = require("../models/car.model");
const Owner = require("../models/owner.model");

const carRepository = {
  findAll: async () => {
    return await Car.find();
  },

  findById: async (id) => {
    return await Car.findById(id);
  },

  create: async (carData) => {
    const newCar = new Car(carData);
    return await newCar.save();
  },

  findCarByLicensePlate: async (licensePlate) => {
    return await Car.findOne({ licensePlate });
  },

  findRejectedCarsBefore: async (cutoffTime) => {
    return await Car.find({
      status: "rejected",
      updatedAt: { $lt: cutoffTime },
    });
  },

  update: async (id, carData) => {
    return await Car.findByIdAndUpdate(id, carData, { new: true });
  },

  delete: async (id) => {
    return await Car.findByIdAndDelete(id);
  },

  findByPage: async (page, limit, sortBy, order) => {
    const skip = (page - 1) * limit;
    return await Car.find()
      .sort({ [sortBy]: order })
      .skip(skip)
      .limit(limit)
      .exec();
  },

  countAll: async () => {
    return await Car.countDocuments();
  },

  filterCars: async (filter, page, limit) => {
    const skip = (page - 1) * limit;
    return await Car.find(filter).skip(skip).limit(limit);
  },

  countWithFilter: async (filter) => {
    return await Car.countDocuments(filter);
  },

  findByBrand: async (brand) => {
    return await Car.find({ brand });
  },
  findByOwnerId: async (ownerId, page, limit) => {
    const skip = (page - 1) * limit;

    const ownerDocs = await Owner.find({ user: ownerId }).select("car");
    const carIds = ownerDocs.map((o) => o.car);

    return await Car.find({ _id: { $in: carIds } })
      .skip(skip)
      .limit(limit);
  },

  countByOwnerId: async (ownerId) => {
    const ownerDocs = await Owner.find({ user: ownerId }).select("car");
    const carIds = ownerDocs.map((o) => o.car);

    return await Car.countDocuments({ _id: { $in: carIds } });
  },

  // findByOwnerId: async (ownerId) => {
  //   const owners = await Owner.find({ user: ownerId }).populate("car");
  //   return owners.map((owner) => owner.car);
  // },
};

module.exports = carRepository;
