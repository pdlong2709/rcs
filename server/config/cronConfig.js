// src/config/cronConfig.js
export const cronConfig = {
  cleanRejectedCars: {
    interval: "*/14 * * * *", //  Chạy mỗi 60 phút
    expiredMinutes: 14,       // Xóa xe bị từ chối sau 60 phút
  },
};