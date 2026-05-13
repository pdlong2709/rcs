const mongoose = require("mongoose");

const imageSchema = new mongoose.Schema({
  url: String,
  public_id: String,
});

const imageFrontSchema = new mongoose.Schema({
  url: String,
  public_id: String,
});

const imageBackSchema = new mongoose.Schema({
  url: String,
  public_id: String,
});

const imageLeftSchema = new mongoose.Schema({
  url: String,
  public_id: String,
});

const imageRightSchema = new mongoose.Schema({
  url: String,
  public_id: String,
});

const CarSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    licensePlate: { type: String, required: true, unique: true },
    brand: { type: String, required: true },
    model: { type: String, required: true },
    color: { type: String, required: true },
    productionYear: { type: Number, required: true },
    basePrice: { type: Number, required: true },
    deposit: { type: Number, required: true },
    address: { type: String, required: true },
    description: { type: String },
    additionsFunctions: { type: [String] },
    termOfUse: { type: String },
    image: imageSchema,
    imageFront: imageFrontSchema,
    imageBack: imageBackSchema,
    imageLeft: imageLeftSchema,
    imageRight: imageRightSchema,
    seats: { type: Number },
    transmission: { type: String, enum: ["Manual", "Automatic"] },
    fuel: {
      type: String,
      enum: ["Xăng", "Dầu", "Xăng và dầu", "Điện"],
      required: true,
    },
    fuelConsumption: { type: String },
    detailedDescription: { type: String },
    status: {
      type: String,
      enum: ["active", "inactive", "pending", "rejected"],
      default: "pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Car", CarSchema);
