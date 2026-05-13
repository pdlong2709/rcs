const carService = require("../services/car.service.js");

const getAllCars = async (req, res) => {
  try {
    const cars = await carService.getAllCars();
    res
      .status(200)
      .json({ message: "Cars retrieved successfully", data: cars });
  } catch (error) {
    res.status(500).json({ message: "Error retrieving cars", error });
  }
};

const getCarById = async (req, res) => {
  const { id } = req.params;
  try {
    const car = await carService.getCarById(id);
    if (!car) {
      return res.status(404).json({ message: "Car not found" });
    }
    res.status(200).json({ message: "Car retrieved successfully", data: car });
  } catch (error) {
    res.status(500).json({ message: "Error retrieving car", error });
  }
};

const createCar = async (req, res) => {
  try {
    const newCar = await carService.createCar(req.body, req.files, req.UserID);
    res.status(201).json({ message: "Car added successfully", data: newCar });
  } catch (error) {
    console.error("Error adding car", error);

    let message = "Error adding car";

    if (error.name === "ValidationError") {
      message = Object.values(error.errors)
        .map((val) => val.message)
        .join(", ");
    }

    if (error.code === 11000 && error.keyPattern?.licensePlate) {
      message = "The license plate already exists.";
    }

    res.status(500).json({ message });
  }
};

const editCar = async (req, res) => {
  try {
    const carId = req.params.id;
    const updateData = req.body;
    const files = req.files;

    const updatedCar = await carService.editCar(carId, updateData, files);

    res.status(200).json({
      message: "Car updated successfully",
      data: updatedCar,
    });
  } catch (error) {
    console.error("Error editing car:", error);
    res.status(500).json({
      message: "Failed to update car",
      error: error.message,
    });
  }
};

const runCarCleanup = async (expiredMinutes) => {
  try {
    const deleted = await carService.deleteOldRejectedCars(expiredMinutes);
    console.log(`Cron: Đã xóa ${deleted} xe bị từ chối quá 14 phút.`);
  } catch (err) {
    console.error("Cron lỗi:", err);
  }
};

const updateCar = async (req, res) => {
  const { id } = req.params;
  try {
    const updatedCar = await carService.updateCar(id, req.body);
    if (!updatedCar) {
      return res.status(404).json({ message: "Không tìm thấy xe" });
    }
    res
      .status(200)
      .json({ message: "Car updated successfully", data: updatedCar });
  } catch (error) {
    res.status(500).json({ message: "Error updating car", error });
  }
};

const deleteCar = async (req, res) => {
  const { id } = req.params;
  try {
    const deletedCar = await carService.deleteCar(id);
    if (!deletedCar) {
      return res.status(404).json({ message: "Không tìm thấy xe" });
    }
    res.status(200).json({ message: "Xe được xóa", data: deletedCar || "" });
  } catch (error) {
    res.status(500).json({ message: "Lỗi khi xóa xe", error });
  }
};

const getAllCarsByPage = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 8;
    const sortBy = req.query.sortBy || "title";
    const order = req.query.order === "desc" ? -1 : 1;

    const result = await carService.getAllCarsByPage(
      page,
      limit,
      sortBy,
      order
    );
    res.status(200).json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

const filterCar = async (req, res) => {
  try {
    const result = await carService.filterCars(req.query);
    res.status(200).json({
      message: "Cars retrieved successfully",
      ...result,
    });
  } catch (error) {
    res.status(500).json({ message: "Error retrieving cars", error });
  }
};

const checkLicensePlate = async (req, res) => {
  try {
    const { licensePlate } = req.query;

    const existing = await carService.getCarByLicensePlate(licensePlate);

    return res.status(200).json({ exists: !!existing });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

const getAllCarsByBrand = async (req, res) => {
  try {
    const brand = req.query.brand;
    const cars = await carService.getAllCarsByBrand(brand);
    if (cars.length === 0) {
      return res.status(404).json({ message: "Not found!" });
    }
    return res.status(200).json({
      message: "Get car successfully!",
      data: cars,
    });
  } catch (err) {
    res.status(500).json({ message: "Error retrieving cars" });
  }
};

const getLocations = async (req, res) => {
  try {
    const { q } = req.query;
    const results = await carService.getLocations(q);
    res.json(results);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

const reverseGeocode = async (req, res) => {
  try {
    const { lat, lng } = req.query;
    const result = await carService.reverseGeocode(lat, lng);
    res.json(result);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

const getCarOwerId = async (req, res) => {
  const { owerId } = req.params;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 8;

  try {
    const results = await carService.getCarByOwnerId(owerId, page, limit);

    res.status(200).json({
      message: "Car retrieved successfully",
      data: results.data,
      total: results.total,
      page: results.page,
      limit: results.limit,
    });
  } catch (error) {
    console.error("Error in getCarOwerId:", error);
    res.status(500).json({ message: "Error retrieving car", error });
  }
};

// const getCarOwerId = async (req, res) => {
//   const { owerId } = req.params;
//   try {
//     const cars = await carService.getCarByOwnerId(owerId);
//     if (!cars) {
//       return res.status(404).json({ message: "Car not found" });
//     }
//     res.status(200).json({ message: "Car retrieved successfully", data: cars });
//   } catch (error) {
//     res.status(500).json({ message: "Error retrieving car", error });
//   }
// };

module.exports = {
  getAllCars,
  getCarById,
  createCar,
  updateCar,
  deleteCar,
  getAllCarsByPage,
  filterCar,
  checkLicensePlate,
  getAllCarsByBrand,
  getLocations,
  reverseGeocode,
  getCarOwerId,
  runCarCleanup,
  editCar,
};

// const Car = require("../models/car.model");
// const Owner = require("../models/owner.model");

// const getAllCars = async (req, res) => {
//   try {
//     const cars = await Car.find();
//     res
//       .status(200)
//       .json({ message: "Cars retrieved successfully", data: cars });
//   } catch (error) {
//     res.status(500).json({ message: "Error retrieving cars", error });
//   }
// };

// const getCarById = async (req, res) => {
//   const { id } = req.params;
//   try {
//     const car = await Car.findById(id);
//     if (!car) {
//       return res.status(404).json({ message: "Car not found" });
//     }
//     res.status(200).json({ message: "Car retrieved successfully", data: car });
//   } catch (error) {
//     res.status(500).json({ message: "Error retrieving car", error });
//   }
// };

// const createCar = async (req, res) => {
//   const {
//     name,
//     licensePlate,
//     brand,
//     model,
//     color,
//     productionYear,
//     fuelType,
//     basePrice,
//     deposit,
//     address,
//     description,
//     additionsFunctions,
//     termOfUse,
//     image,
//   } = req.body;
//   try {
//     const newCar = new Car({
//       name,
//       licensePlate,
//       brand,
//       model,
//       color,
//       productionYear,
//       fuelType,
//       basePrice,
//       deposit,
//       address,
//       description,
//       additionsFunctions,
//       termOfUse,
//       image,
//     });
//     await newCar.save();
//     res.status(201).json({ message: "Car created successfully", data: newCar });
//   } catch (error) {
//     res.status(500).json({ message: "Error creating car", error });
//   }
// };

// const updateCar = async (req, res) => {
//   const { id } = req.params;
//   const { make, model, year, price } = req.body;
//   try {
//     const updatedCar = await Car.findByIdAndUpdate(
//       id,
//       { make, model, year, price },
//       { new: true }
//     );
//     if (!updatedCar) {
//       return res.status(404).json({ message: "Car not found" });
//     }
//     res
//       .status(200)
//       .json({ message: "Car updated successfully", data: updatedCar });
//   } catch (error) {
//     res.status(500).json({ message: "Error updating car", error });
//   }
// };

// const deleteCar = async (req, res) => {
//   const { id } = req.params;
//   try {
//     const deletedCar = await Car.findByIdAndDelete(id);
//     if (!deletedCar) {
//       return res.status(404).json({ message: "Car not found" });
//     }
//     res.status(200).json({ message: "Car deleted successfully" });
//   } catch (error) {
//     res.status(500).json({ message: "Error deleting car", error });
//   }
// };

// const getAllCarsByPage = async (req, res) => {
//   try {
//     const page = parseInt(req.query.page) || 1;
//     const limit = parseInt(req.query.limit) || 8;
//     const sortBy = req.query.sortBy || "title";
//     const order = req.query.order === "desc" ? -1 : 1;
//     const skip = (page - 1) * limit;

//     const cars = await Car.find()
//       .sort({ [sortBy]: order })
//       .skip(skip)
//       .limit(limit)
//       .exec();

//     const total = await Car.countDocuments();

//     res.status(200).json({
//       total,
//       page,
//       limit,
//       data: cars,
//     });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Lỗi server" });
//   }
// };

// const filterCar = async (req, res) => {
//   try {
//     const filter = {};

//     if (req.query.seat) {
//       const seatArray = req.query.seat.split(",").map(Number);
//       filter.seats = { $in: seatArray };
//     }

//     if (req.query.brand) {
//       const brandArray = req.query.brand.split(",");
//       filter.brand = { $in: brandArray };
//     }

//     if (req.query.transmission) {
//       const transmissionArray = req.query.transmission.split(",");
//       filter.transmission = { $in: transmissionArray };
//     }

//     if (req.query.fuel) {
//       const fuelArray = req.query.fuel.split(",");
//       filter.fuel = { $in: fuelArray };
//     }

//     if (req.query.location) {
//       const locationArray = req.query.location.split(",");
//       filter.address = { $in: locationArray };
//     }

//     const page = parseInt(req.query.page) || 1;
//     const limit = parseInt(req.query.limit) || 8;
//     const skip = (page - 1) * limit;

//     const cars = await Car.find(filter).skip(skip).limit(limit);
//     const total = await Car.countDocuments(filter);

//     res.status(200).json({
//       message: "Cars retrieved successfully",
//       data: cars,
//       total,
//       limit,
//     });
//   } catch (error) {
//     res.status(500).json({ message: "Error retrieving cars", error });
//   }
// };

// const getAllCarsByBrand = async (req, res) => {
//   try {
//     const brand = req.query.brand;
//     const cars = await Car.find({ brand: brand });
//     if (cars.length < 0) {
//       return res.status(404).json({ message: "Not found!" });
//     }
//     return res.status(200).json({
//       message: "Get car successfully!",
//       data: cars,
//     });
//   } catch (err) {
//     res.status(500).json({ message: "Error retrieving cars" });
//   }
// };

// const getLocations = async (req, res) => {
//   try {
//     const { q } = req.query;
//     const response = await axios.get(
//       "https://nominatim.openstreetmap.org/search",
//       {
//         params: {
//           q: `${q}, Việt Nam`,
//           format: "json",
//           addressdetails: 1,
//           limit: 5,
//         },
//       }
//     );

//     const results = response.data.map((place) => ({
//       fullAddress: place.display_name,
//       lat: place.lat,
//       lon: place.lon,
//     }));

//     res.json(results);
//   } catch (err) {
//     res.status(500).json(err.message);
//   }
// };

// const reverseGeocode = async (req, res) => {
//   try {
//     const { lat, lng } = req.query;
//     const response = await axios.get(
//       "https://nominatim.openstreetmap.org/reverse",
//       {
//         params: {
//           lat,
//           lon: lng,
//           format: "json",
//         },
//       }
//     );

//     res.json({ address: response.data.display_name });
//   } catch (err) {
//     res.status(500).json(err.message);
//   }
// };

// const getCarOwerId = async (req, res) => {
//   const { owerId } = req.params;
//   try {
//     const owners = await Owner.find({ user: owerId }).populate('car');

//     const cars = owners.map(owner => owner.car);
//     if (!cars) {
//       return res.status(404).json({ message: "Car not found" });
//     }
//     res.status(200).json({ message: "Car retrieved successfully", data: cars });
//   } catch (error) {
//     res.status(500).json({ message: "Error retrieving car", error });
//   }
// };

// module.exports = {
//   getAllCars,
//   getCarById,
//   createCar,
//   updateCar,
//   deleteCar,
//   getAllCarsByPage,
//   filterCar,
//   getAllCarsByBrand,
//   getLocations,
//   reverseGeocode,
//   getCarOwerId
// };
