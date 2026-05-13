const Payment = require('../models/payment.model.js');

const paymentRepo = {
    getTotalRevenue: async (matchFilter, groupFilter) => {
        try {
            const revenue = await Payment.aggregate([
                { $match: matchFilter },
                { $group: groupFilter } 
            ]);
            return revenue;
        } catch (error) {
            throw new Error(error.message);
        }
    },

    getRevenueByMonthInYear: async (carsIdList, year) => {
        try {
            const revenueByMonth = await Payment.aggregate([
                {
                    $lookup: {
                        from: "bookings",
                        localField: 'booking', // tên trường dữ liệu trong payment
                        foreignField: '_id', // tên trường dữ liệu bảng from - bookings
                        as: 'booking'
                    }
                },
                { $unwind: '$booking' }, // phẳng hóa trường booking, lookup có thể trả về mảng => unwind về object
                {
                    $match: {
                        'booking.car': { $in: carsIdList },
                        $expr: {
                            $eq: [{ $year: "$paymentDate" }, year] // tìm payment thanh toán trong năm đã cho
                            // dùng expr để so sánh nâng cao bằng eq/in/and... so sánh phần tử đầu vs phần tử 2 trong mảng
                        }
                    }
                },
                {
                    $group: { // nhóm các payment cùng tháng lại với nhau, tính tổng của tháng đó
                        _id: { $month: '$paymentDate' },
                        revenue: { $sum: '$amount' }
                    }
                }
            ]);
            return revenueByMonth;
        } catch (error) {
            throw new Error(error.message);
        }
    },

    createPayment: async (payment) => {
        const newPayment = new Payment(payment);
        return await newPayment.save();
    },

    findPaymentByFilter: async (filter) => {
        const payment = await Payment.find(filter);
        return payment;
    },

    updatePaymentById: async (paymentId, updateData) => {
        const updatedPayment = await Payment.findByIdAndUpdate(
            paymentId,
            updateData,
            { new: true}
        )
        return updatedPayment;
    }
}

module.exports = paymentRepo
