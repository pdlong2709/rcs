const { RefundPolicy } = require("./EnumCode");

const validatePassword = (password) => {
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^])[A-Za-z\d@$!%*?&#^]{8,}$/
  if (regex.test(password)) {
    return true;
  }
  return false;
}

const formatDate = (date) => {
  const d = new Date(date);
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();
  return `${year}-${month}-${day}`;
};

function parseVnpDate(vnpDateStr) {
  const year = vnpDateStr.slice(0, 4);
  const month = vnpDateStr.slice(4, 6);
  const day = vnpDateStr.slice(6, 8);
  const hour = vnpDateStr.slice(8, 10);
  const min = vnpDateStr.slice(10, 12);
  const sec = vnpDateStr.slice(12, 14);
  return new Date(`${year}-${month}-${day}T${hour}:${min}:${sec}`);
}

const checkRefundPercent = (startDate) => {
  const currentDate = new Date();

  const timeDiffHour = (startDate - currentDate) / (1000 * 60 * 60);

  let refundPercent = 0;
  if (timeDiffHour >= RefundPolicy.REFUND_100.minHoursBefore) {
    refundPercent = RefundPolicy.REFUND_100.refundPercent
  } else if (timeDiffHour >= RefundPolicy.REFUND_50.minHoursBefore) {
    refundPercent = RefundPolicy.REFUND_50.refundPercent
  }

  return refundPercent;
}

module.exports = { validatePassword, formatDate, checkRefundPercent }