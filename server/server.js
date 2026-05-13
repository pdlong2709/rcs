const scheduleCarCleanup = require("./src/cron/deleteRejectedCars.cron.js");
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db.js");
const router = require("./src/routes/index.route.js");
const app = express();
scheduleCarCleanup();
connectDB();
app.use(cors());
app.use(express.json());
app.use("/", router);
const PORT = process.env.PORT || 9999;
app.listen(PORT, () => {
  console.log(`localhost://${PORT}`);
});
