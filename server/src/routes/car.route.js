const express = require("express");
const carRouter = express.Router();
const {
  getAllCars,
  getCarById,
  createCar,
  updateCar,
  deleteCar,
  getAllCarsByPage,
  filterCar,
  getAllCarsByBrand,
  getLocations,
  reverseGeocode,
  getCarOwerId,
  checkLicensePlate,
  editCar,
} = require("../controllers/car.controller.js");
const multer = require("multer");
const { storage } = require("../middleware/upload.js");
const { verifyToken } = require("../middleware/authorization.js");
const upload = multer({ storage });

carRouter.get("/", getAllCars);
carRouter.get("/checkLicensePlate", checkLicensePlate);
carRouter.get("/page", getAllCarsByPage);
carRouter.get("/filter", filterCar);
carRouter.get("/getAllCarsByBrand", getAllCarsByBrand);
carRouter.get("/locations", getLocations);
carRouter.get("/reverseGeocode", reverseGeocode);
carRouter.get("/:id", getCarById);
carRouter.post(
  "/",
  verifyToken,
  upload.fields([
    { name: "image", maxCount: 1 },
    { name: "imageFront", maxCount: 1 },
    { name: "imageBack", maxCount: 1 },
    { name: "imageLeft", maxCount: 1 },
    { name: "imageRight", maxCount: 1 },
  ]),
  createCar
);
carRouter.put(
  "/:id",
  verifyToken,
  upload.fields([
    { name: "image", maxCount: 1 },
    { name: "imageFront", maxCount: 1 },
    { name: "imageBack", maxCount: 1 },
    { name: "imageLeft", maxCount: 1 },
    { name: "imageRight", maxCount: 1 },
  ]),
  editCar
);
carRouter.put("/:id/updateCar", updateCar);
carRouter.delete("/:id", deleteCar);
carRouter.get("/owner/:owerId", getCarOwerId);
module.exports = carRouter;
