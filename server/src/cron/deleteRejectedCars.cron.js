// src/cron/deleteRejectedCars.cron.js
const cron = require("node-cron");
const { runCarCleanup } = require("../controllers/car.controller.js");
const { cronConfig } = require("../../config/cronConfig.js");

const scheduleCarCleanup = () => {
  const { interval, expiredMinutes } = cronConfig.cleanRejectedCars;

  const task = cron.schedule(interval, async () => {
    console.log(`Đang xóa các xe bị từ chối quá ${expiredMinutes} phút...`);
    await runCarCleanup(expiredMinutes);
  });

  return task;
};

module.exports = scheduleCarCleanup;
