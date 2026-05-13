const carRepository = require("../repositories/car.repository");
const ownerRepo = require("../repositories/owner.repository");
const cloudinary = require("../../config/cloudinary");

const carService = {
  getAllCars: async () => {
    return await carRepository.findAll();
  },

  getCarById: async (id) => {
    return await carRepository.findById(id);
  },

  createCar: async (carData, files, userId) => {
    try {
      const licensePlateRegex = /^[0-9]{2}[A-Z]-[0-9]{5}$/;

      if (!licensePlateRegex.test(carData.licensePlate)) {
        throw new Error(
          "License plate format is incorrect. Example: 30A-12345"
        );
      }

      if (
        !files ||
        !files.image ||
        !files.imageFront ||
        !files.imageBack ||
        !files.imageLeft ||
        !files.imageRight
      ) {
        throw new Error("Missing required image files");
      }
      if (
        !carData.name ||
        !carData.licensePlate ||
        !carData.brand ||
        !carData.model ||
        !carData.color ||
        !carData.productionYear ||
        !carData.basePrice ||
        !carData.deposit ||
        !carData.address
      ) {
        throw new Error("Missing required car data fields");
      }
      if (
        !carData.fuel ||
        !["Xăng", "Dầu", "Xăng và dầu", "Điện"].includes(carData.fuel)
      ) {
        throw new Error("Invalid fuel type");
      }
      if (
        !carData.transmission ||
        !["Manual", "Automatic"].includes(carData.transmission)
      ) {
        throw new Error("Invalid transmission type");
      }
      if (!carData.seats || isNaN(carData.seats) || carData.seats <= 0) {
        throw new Error("Invalid number of seats");
      }
      if (!carData.termOfUse) {
        throw new Error("Missing term of use");
      }
      if (!carData.description) {
        throw new Error("Missing car description");
      }
      if (!carData.fuelConsumption) {
        throw new Error("Missing fuel consumption information");
      }

      const additionsFunctions = Array.isArray(carData.additionsFunctions)
        ? carData.additionsFunctions
        : carData.additionsFunctions
        ? JSON.parse(carData.additionsFunctions)
        : [];

      const fullCarData = {
        ...carData,
        additionsFunctions,
        image: {
          url: files.image?.[0].path,
          public_id: files.image?.[0].filename,
        },
        imageFront: {
          url: files.imageFront?.[0].path,
          public_id: files.imageFront?.[0].filename,
        },
        imageBack: {
          url: files.imageBack?.[0].path,
          public_id: files.imageBack?.[0].filename,
        },
        imageLeft: {
          url: files.imageLeft?.[0].path,
          public_id: files.imageLeft?.[0].filename,
        },
        imageRight: {
          url: files.imageRight?.[0].path,
          public_id: files.imageRight?.[0].filename,
        },
      };

      const newCar = await carRepository.create(fullCarData);
      if (newCar) {
        await ownerRepo.insertCarToOwner(userId, newCar._id);
      }
    } catch (error) {
      throw error;
    }
  },

  editCar: async (carId, updateData, files) => {
    if (!carId) {
      throw new Error("Missing car ID");
    }

    const car = await carRepository.findById(carId);
    if (!car) {
      throw new Error("Car not found");
    }

    let parsedAdditionsFunctions = [];
    if (typeof updateData.additionsFunctions === "string") {
      try {
        parsedAdditionsFunctions = JSON.parse(updateData.additionsFunctions);
      } catch (err) {
        console.error("Lỗi parse additionsFunctions:", err);
        parsedAdditionsFunctions = [];
      }
    } else if (Array.isArray(updateData.additionsFunctions)) {
      parsedAdditionsFunctions = updateData.additionsFunctions;
    }

    // Gán lại vào updateData để cập nhật cùng lúc
    updateData.additionsFunctions = parsedAdditionsFunctions;

    // Cập nhật các thông tin text
    Object.assign(car, updateData);

    // Cập nhật ảnh nếu có gửi lên mới
    if (files?.imageFront?.[0]) {
      if (car.imageFront?.public_id) {
        await cloudinary.uploader.destroy(car.imageFront.public_id);
      }
      car.imageFront = {
        url: files.imageFront[0].path,
        public_id: files.imageFront[0].filename,
      };
    }
    if (files?.imageBack?.[0]) {
      if (car.imageBack?.public_id) {
        await cloudinary.uploader.destroy(car.imageBack.public_id);
      }
      car.imageBack = {
        url: files.imageBack[0].path,
        public_id: files.imageBack[0].filename,
      };
    }
    if (files?.imageLeft?.[0]) {
      if (car.imageLeft?.public_id) {
        await cloudinary.uploader.destroy(car.imageLeft.public_id);
      }
      car.imageLeft = {
        url: files.imageLeft[0].path,
        public_id: files.imageLeft[0].filename,
      };
    }
    if (files?.imageRight?.[0]) {
      if (car.imageRight?.public_id) {
        await cloudinary.uploader.destroy(car.imageRight.public_id);
      }
      car.imageRight = {
        url: files.imageRight[0].path,
        public_id: files.imageRight[0].filename,
      };
    }
    if (files?.image?.[0]) {
      if (car.image?.public_id) {
        await cloudinary.uploader.destroy(car.image.public_id);
      }
      car.image = {
        url: files.image[0].path,
        public_id: files.image[0].filename,
      };
    }

    car.status = "pending";

    await car.save();
    return car;
  },

  getCarByLicensePlate: async (licensePlate) => {
    if (!licensePlate) {
      throw new Error("licensePlate is required");
    }
    return await carRepository.findCarByLicensePlate(licensePlate);
  },

  deleteOldRejectedCars: async (expiredMinutes) => {
    const cutoff = new Date(Date.now() - expiredMinutes * 60 * 1000);
    // Lấy danh sách xe bị từ chối quá hạn
    const carsToDelete = await carRepository.findRejectedCarsBefore(cutoff);
    for (const car of carsToDelete) {
      // Duyệt qua các trường ảnh cần xóa
      const imageFields = [
        "image",
        "imageFront",
        "imageBack",
        "imageLeft",
        "imageRight",
      ];

      for (const field of imageFields) {
        const publicId = car[field]?.public_id;
        if (publicId) {
          try {
            await cloudinary.uploader.destroy(publicId);
            // console.log(`Đã xóa ảnh Cloudinary: ${publicId}`);
          } catch (error) {
            console.error(
              // `Lỗi khi xóa ảnh ${publicId} trên Cloudinary:`,
              error.message
            );
          }
        }
      }

      // Sau khi xóa ảnh → xóa luôn tài liệu xe
      await carRepository.delete(car._id);
    }

    return carsToDelete.length;
  },

  updateCar: async (id, carData) => {
    return await carRepository.update(id, carData);
  },

  deleteCar: async (id) => {
    return await carRepository.delete(id);
  },

  getAllCarsByPage: async (page, limit, sortBy, order) => {
    const [cars, total] = await Promise.all([
      carRepository.findByPage(page, limit, sortBy, order),
      carRepository.countAll(),
    ]);
    return { total, page, limit, data: cars };
  },

  async filterCars(query) {
    const filter = {};

    if (query.seat) filter.seats = { $in: query.seat.split(",").map(Number) };
    if (query.brand) filter.brand = { $in: query.brand.split(",") };
    if (query.transmission)
      filter.transmission = { $in: query.transmission.split(",") };
    if (query.fuel) filter.fuel = { $in: query.fuel.split(",") };
    if (query.location) filter.address = { $in: query.location.split(",") };

    const page = parseInt(query.page) || 1;
    const limit = parseInt(query.limit) || 8;

    const [cars, total] = await Promise.all([
      carRepository.filterCars(filter, page, limit),
      carRepository.countWithFilter(filter),
    ]);

    return { data: cars, total, limit };
  },

  getAllCarsByBrand: async (brand) => {
    return await carRepository.findByBrand(brand);
  },

  getCarByOwnerId: async (ownerId, page, limit) => {
    const [cars, total] = await Promise.all([
      carRepository.findByOwnerId(ownerId, page, limit),
      carRepository.countByOwnerId(ownerId),
    ]);
    return { total, page, limit, data: cars };
  },
  //  getCarByOwnerId: async (ownerId) => {
  //   return await carRepository.findByOwnerId(ownerId);
  // },
};

module.exports = carService;
