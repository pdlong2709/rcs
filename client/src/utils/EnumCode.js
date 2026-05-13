const UserRole = Object.freeze({
    ADMIN: 'admin',
    CUSTOMER: 'customer',
    OWNER: 'owner',
});

const ReturnCode = Object.freeze({
    SUCCESS: 0,
    FAILED: 1,
})

const BookingStatus = Object.freeze({
    PENDING: "pending",
    CONFIRMED: "confirmed",
    CANCELLED: "cancelled",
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

const MessageId = Object.freeze({

})

export { UserRole, ReturnCode, BookingStatus, CarStatus }