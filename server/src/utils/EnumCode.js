const ExpriredTime = Object.freeze({
    EMAIL_VERIFY: 24, // verification email when register - hour
    JWT_EXPIRED: 2, // hour
});

const BookingStatus = Object.freeze({
    PENDING: "pending",
    CONFIRMED: "confirmed",
    CANCELLED: "cancelled",
    COMPLETED: "completed",
    PAID: 'paid',
    FAILED: 'failed'
});

const PaymentStatus = Object.freeze({
    PENDING: "pending",
    COMPLETED: "completed",
    PAID: 'paid',
    FAILED: 'failed'
});

const CarStatus = Object.freeze({
    PENDING: 'pending', // đợi owner confirm
    INACTIVE: 'inactive', // có thể thuê
    AVAILABLE: 'available', // đã được book
    BOOKED: 'booked',
    MAINTENANCE: 'maintenance',
    RESERVED: 'reserved',
    RENTED: 'rented',
    RETURNED: 'returned'
})

const RefundPolicy = Object.freeze({
    REFUND_100: { // hoàn 100% trước 72h
        minHoursBefore: 72,
        refundPercent: 1
    },
    REFUND_50: {
        minHoursBefore: 24,
        refundPercent: 0.5
    },
    REFUND_0: {
        minHoursBefore: 0,
        refundPercent: 0
    }
})

module.exports = { ExpriredTime, BookingStatus, RefundPolicy, PaymentStatus, CarStatus }