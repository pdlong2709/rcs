import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "@fortawesome/fontawesome-free/css/all.min.css";
import NavigationBar from "../Component/NavigationBar";
import Footer from "../Component/Footer";
import axios from "axios";
import { Container, Row, Col, Card, Spinner, Badge, Button, Modal } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import Pagination from "../Vehicle/Pagination";
import "./style.css";
import { BookingStatus, CarStatus } from "../utils/EnumCode";

function ListBooking() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const { id } = useParams();
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const limit = 6;
    const [filterStatus, setFilterStatus] = useState("");

    const [showModalChangeBooking, setShowModalChangeBooking] = useState(false);
    const [showModalAddFeedback, setShowModalAddFeedback] = useState(false);
    const [selectedBooking, setSelectedBooking] = useState(null);
    const [editDriverInfo, setEditDriverInfo] = useState(""); // chỉ dùng 1 field
    const [rating, setRating] = useState(0);
    const [feedbackContent, setFeedbackContent] = useState("")
    const [showConfirm, setShowConfirm] = useState(false);
    const [selectedBookingId, setSelectedBookingId] = useState(null);

    // 🧠 Gọi API mỗi khi filter hoặc page thay đổi
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState("");
    const [showErrorToast, setShowErrorToast] = useState(false);

    const navigate = useNavigate();

    const goToCarDetail = (carId) => {
        navigate(`/vehicles/${id}/carDetail/${carId}`);
    };
    const handleAddFeedback = (booking) => {
        setSelectedBooking(booking);
        setShowModalAddFeedback(true);
    }

    const handleEditClick = (booking) => {
        setSelectedBooking(booking);
        setEditDriverInfo(booking.driverInfo);
        setShowModalChangeBooking(true);
    };
    const handleSaveChanges = async () => {
        try {
            const updatedBooking = {
                driverInfo: editDriverInfo
            };

            const res = await axios.put(`http://localhost:9999/bookings/${selectedBooking._id}`, updatedBooking);
            window.scrollTo({
                top: 0,
                behavior: "smooth",
            });

            // Cập nhật lại state bookings tại client
            setBookings((prev) =>
                prev.map((b) =>
                    b._id === selectedBooking._id ? { ...b, ...updatedBooking } : b
                )
            );

            setShowModalChangeBooking(false);
            showSuccessToast("Cập nhật tên tài xế thành công!");
        } catch (err) {
            console.error("Lỗi khi cập nhật driverInfo:", err);
        }
    };

    const handleCreateFeedback = async () => {

        try {
            const feedback = {
                rating,
                content: feedbackContent,
                car: selectedBooking.car._id,
                user: selectedBooking.user
            };

            const res = await axios.post(`http://localhost:9999/feedbacks/create`, feedback);

            window.scrollTo({ top: 0, behavior: "smooth" });
            setShowModalAddFeedback(false);
            showSuccessToast("Đánh giá thành công");

            // Reset form
            setRating(0);
            setFeedbackContent("");

        } catch (err) {
            console.error("Lỗi khi tạo đánh giá:", err);
        }
    };


    useEffect(() => {
        const fetchBookings = async () => {
            setLoading(true);

            try {
                const params = {
                    page: currentPage,
                    limit,
                };
                if (filterStatus) params.status = filterStatus;
                // if (filterStartDate) params.startDate = filterStartDate;
                // if (filterEndDate) params.endDate = filterEndDate;

                const queryString = new URLSearchParams(params).toString();
                const res = await axios.get(`http://localhost:9999/bookings/${id}?${queryString}`);
                setBookings(res.data.data);
                console.log(res.data.data)
                setTotalPages(res.data.totalPages);
            } catch (err) {
                console.error("Lỗi khi gọi API:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchBookings();
    }, [id, currentPage, filterStatus]);

    const formatDate = (isoString) => {
        const date = new Date(isoString);
        return date.toLocaleDateString("vi-VN", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric"
        });
    };
    const handleCancelBooking = async (bookingId) => {
        try {
            console.log(localStorage.getItem("token"))
            await axios.put(`http://localhost:9999/bookings/${bookingId}/cancelRefund`, {}, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                    "Content-Type": "application/json",
                },
            }); // hoặc PATCH
            // Cách 1: Tải lại danh sách
            setBookings(prev =>
                prev.map(b => b._id === bookingId ? { ...b, status: "cancelled" } : b)
            );
            showSuccessToast("Huỷ booking thành công!");

        } catch (error) {
            const message =
                error.response?.data?.message ||
                error.message ||
                "Đã xảy ra lỗi không xác định";
            handleShowErrorToast(message);
        }
    };

    const handelUpdateCarStatus = async (booking, status) => {
        try {
            await axios.put(`http://localhost:9999/cars/${booking.car._id}/updateCar`, { status: status });
            setBookings(prev =>
                prev.map(b => b._id === booking._id ? { ...b, car: { ...b.car, status: status } } : b)
            );
            showSuccessToast("Xác nhận hoàn thành booking thành công!");
        } catch (error) {
            handleShowErrorToast(error.message)
        }
    }

    const showSuccessToast = (message) => {
        setToastMessage(message);
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000); // 3 giây tự tắt
    };

    const handleShowErrorToast = (message) => {
        setToastMessage(message);
        setShowErrorToast(true);
        setTimeout(() => setShowErrorToast(false), 3000); // 3 giây tự tắt
    };

    const calculateTotalPrice = (booking) => {
        const start = new Date(booking.startDate);
        const end = new Date(booking.endDate);
        const rentalHours = (end - start) / (1000 * 60 * 60);

        const car = booking.car;
        const quantity = 1; // Nếu có số lượng xe thì thay bằng biến thực tế
        const priceOption = rentalHours <= 4 ? "4h" : "daily";

        if (priceOption === "4h") {
            const baseHours = Math.min(4, rentalHours);
            const extraHours = Math.max(0, rentalHours - 4);
            const basePrice = car.basePrice * quantity;
            const extraPrice = (car.basePrice / 4) * extraHours * quantity * 0.1;
            return Math.round(basePrice + extraPrice);
        } else {
            const fullDays = Math.floor(rentalHours / 24);
            const extraHours = rentalHours % 24;
            const dailyRate = car.basePrice * 6;
            const fullDaysPrice = dailyRate * fullDays * quantity;
            const extraHoursPrice = extraHours > 0
                ? (car.basePrice / 4) * extraHours * quantity * 0.1
                : 0;
            return Math.round(fullDaysPrice + extraHoursPrice);
        }
    };

    return (
        <div>
            <NavigationBar primaryButtonLink="#footer" id={id} />
            <Container className="my-5 mt-5 pt-5">
                <h2 className="text-start mb-4 mt-2 pt-2">Danh sách các Booking</h2>

                {/* Bộ lọc */}
                <Row>
                    {/* <Col md={4} className="mb-3">
                        <label className="form-label fw-semibold">Ngày bắt đầu</label>
                        <input
                            type="date"
                            className="form-control"
                            value={filterStartDate}
                            onChange={(e) => setFilterStartDate(e.target.value)}
                        />
                    </Col>
                    <Col md={4} className="mb-3">
                        <label className="form-label fw-semibold">Ngày kết thúc</label>
                        <input
                            type="date"
                            className="form-control"
                            value={filterEndDate}
                            onChange={(e) => setFilterEndDate(e.target.value)}
                        />
                    </Col> */}
                    <Col md={4} className="mb-3">
                        <label className="form-label fw-semibold">Trạng thái</label>
                        <select
                            className="form-select"
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                        >
                            <option value="">Tất cả</option>
                            <option value="confirmed">confirmed</option>
                            <option value="pending">pending</option>
                            <option value="cancelled">cancelled</option>
                        </select>
                    </Col>
                </Row>

                {/* Loading hoặc danh sách */}
                {loading ? (
                    <div className="d-flex justify-content-center">
                        <Spinner animation="border" variant="primary" />
                    </div>
                ) : (
                    <Row>
                        {bookings.length === 0 ? (
                            <div className="text-center text-muted my-5 w-100">
                                <i className="fas fa-info-circle me-2"></i>
                                Không có booking nào phù hợp.
                            </div>
                        ) : (
                            <>
                                {bookings.map((booking, index) => (
                                    <Col key={index} md={4} className="mb-4">
                                        <Card className="booking-card h-100 bg-warning bg-opacity-10">
                                            <Card.Body>

                                                {/* Ảnh xe */}
                                                {booking.car?.image && (
                                                    <Card.Img
                                                        src={booking.car.image?.url}
                                                        alt={booking.car.name}
                                                        fluid
                                                        rounded
                                                        style={{ height: "180px", objectFit: "cover", marginBottom: "10px" }}
                                                        onError={(e) => { e.target.src = "/default-car.png" }}
                                                    />
                                                )}

                                                {/* Tên tài xế */}
                                                <Card.Title>
                                                    <i className="fas fa-id-badge me-2"></i>
                                                    {booking.driverInfo}
                                                </Card.Title>

                                                {/* Thời gian thuê */}
                                                <Card.Text >
                                                    Từ: {formatDate(booking.startDate)} <br />
                                                    Đến: {formatDate(booking.endDate)}
                                                </Card.Text>
                                                <Card.Text>
                                                    Giá thuê:{" "}
                                                    <strong className="text-danger">
                                                        {calculateTotalPrice(booking).toLocaleString("vi-VN")} VND
                                                    </strong>
                                                </Card.Text>
                                                {/* Thông tin xe */}
                                                {booking.car ? (
                                                    <Card.Text>
                                                        Xe: <strong>{booking.car.name}</strong> <br />
                                                        Biển số: <strong>{booking.car.licensePlate}</strong>
                                                    </Card.Text>
                                                ) : (
                                                    <Card.Text className="text-muted fst-italic">
                                                        (Không có thông tin xe)
                                                    </Card.Text>
                                                )}

                                                {/* Thanh toán + trạng thái */}
                                                <Card.Text>
                                                    Phương thức thanh toán: <strong>{booking.paymentMethod}</strong>
                                                </Card.Text>

                                                <Card.Text>
                                                    Trạng thái:{" "}
                                                    <Badge bg={
                                                        booking.status === "confirmed"
                                                            ? "success"
                                                            : booking.status === "pending"
                                                                ? "secondary"
                                                                : "danger"
                                                    }>
                                                        {booking.status}
                                                    </Badge>
                                                </Card.Text>
                                                <Card.Text>
                                                    Trạng thái xe:{" "}
                                                    <Badge bg={
                                                        booking.status === "confirmed"
                                                            ? "success"
                                                            : booking.status === "pending"
                                                                ? "secondary"
                                                                : "danger"
                                                    }>
                                                        {booking.car.status}
                                                    </Badge>
                                                </Card.Text>
                                            </Card.Body>

                                            {/* Footer chứa nút hành động */}
                                            <Card.Footer className="d-flex justify-content-between">
                                                <Button variant="primary" size="sm" onClick={() => handleEditClick(booking)}>
                                                    <i className="fas fa-edit me-1"></i> Edit
                                                </Button>
                                                {booking.car && (
                                                    <Button
                                                        variant="info"
                                                        size="sm"
                                                        onClick={() => goToCarDetail(booking.car._id)}
                                                    >
                                                        <i className="fas fa-car me-1"></i> Car Detail
                                                    </Button>
                                                )}
                                                {booking.status === BookingStatus.COMPLETED && (
                                                    <Button
                                                        variant="outline-warning"
                                                        size="sm"
                                                        className="rounded-pill px-2 py-1 d-flex align-items-center gap-1 small"
                                                        onClick={() => handleAddFeedback(booking)}
                                                    >
                                                        <i className="fas fa-star text-warning"></i>
                                                        Đánh giá
                                                    </Button>
                                                )}
                                                {(booking.status == BookingStatus.PAID ||
                                                    booking.status == BookingStatus.CONFIRMED
                                                ) && (
                                                    <Button
                                                        variant="danger"
                                                        size="sm"
                                                        onClick={() => {
                                                            setSelectedBookingId(booking._id);
                                                            setShowConfirm(true)
                                                        }}
                                                    >
                                                        <i className="fas fa-times me-1"></i> Cancel
                                                    </Button>
                                                )}
                                                {(booking.status == BookingStatus.CONFIRMED &&
                                                    booking.car.status == CarStatus.AVAILABLE
                                                ) && (
                                                    <Button
                                                        variant="success"
                                                        size="sm"
                                                        onClick={() => {
                                                            handelUpdateCarStatus(booking, CarStatus.RESERVED)
                                                        }}
                                                    >
                                                        <i className="fas fa-check me-1"></i> Reserved
                                                    </Button>
                                                )}
                                                {(booking.status == BookingStatus.CONFIRMED &&
                                                    booking.car.status == CarStatus.RESERVED
                                                ) && (
                                                        <Button
                                                            variant="success"
                                                            size="sm"
                                                            onClick={() => {
                                                                 handelUpdateCarStatus(booking, CarStatus.RENTED)
                                                            }}
                                                        >
                                                            <i className="fas fa-check me-1"></i> Pickup
                                                        </Button>
                                                    )}
                                                {(booking.status == BookingStatus.CONFIRMED &&
                                                    booking.car.status == CarStatus.RENTED
                                                ) && (
                                                        <Button
                                                            variant="success"
                                                            size="sm"
                                                            onClick={() => {
                                                                 handelUpdateCarStatus(booking, CarStatus.RETURNED)
                                                            }}
                                                        >
                                                            <i className="fas fa-check me-1"></i> Return
                                                        </Button>
                                                    )}

                                            </Card.Footer>
                                        </Card>

                                    </Col>
                                ))}

                                <div className="d-flex justify-content-center mt-4 w-100">
                                    <Pagination
                                        currentPage={currentPage}
                                        totalPages={totalPages}
                                        onPageChange={setCurrentPage}
                                    />
                                </div>
                            </>
                        )}
                    </Row>
                )}
            </Container>
            {showModalAddFeedback && (
                <Modal show={showModalAddFeedback} onHide={() => setShowModalAddFeedback(false)}>
                    <Modal.Header closeButton>
                        <Modal.Title>Đánh giá tài xế</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <div className="mb-3">
                            <label className="form-label">Đánh giá (chọn số sao)</label>
                            <div className="text-warning">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <i
                                        key={star}
                                        className={`fa-star ${rating >= star ? 'fas' : 'far'} me-1`}
                                        style={{ cursor: 'pointer', fontSize: '20px' }}
                                        onClick={() => setRating(star)}
                                    ></i>
                                ))}
                            </div>
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Nội dung đánh giá</label>
                            <textarea
                                className="form-control"
                                rows={4}
                                value={feedbackContent}
                                onChange={(e) => setFeedbackContent(e.target.value)}
                                placeholder="Viết đánh giá của bạn tại đây..."
                            ></textarea>
                        </div>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={() => setShowModalAddFeedback(false)}>
                            Đóng
                        </Button>
                        <Button variant="primary" onClick={handleCreateFeedback}>
                            Gửi đánh giá
                        </Button>
                    </Modal.Footer>
                </Modal>
            )}

            {showModalChangeBooking && (
                <Modal show={showModalChangeBooking} onHide={() => setShowModalChangeBooking(false)}>
                    <Modal.Header closeButton>
                        <Modal.Title>Thêm Đánh Giá</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        {/* Driver Info - có thể sửa */}
                        <div className="mb-3">
                            <label className="form-label fw-semibold">Tên tài xế</label>
                            <input
                                type="text"
                                className="form-control"
                                value={editDriverInfo}
                                onChange={(e) => setEditDriverInfo(e.target.value)}
                            />
                        </div>

                        {/* Các trường chỉ xem - không cho sửa */}
                        <div className="mb-3">
                            <label className="form-label fw-semibold">Ngày bắt đầu</label>
                            <input
                                type="date"
                                className="form-control"
                                value={selectedBooking?.startDate?.slice(0, 10)}
                                disabled
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label fw-semibold">Ngày kết thúc</label>
                            <input
                                type="date"
                                className="form-control"
                                value={selectedBooking?.endDate?.slice(0, 10)}
                                disabled
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label fw-semibold">Phương thức thanh toán</label>
                            <input
                                type="text"
                                className="form-control"
                                value={selectedBooking?.paymentMethod}
                                disabled
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label fw-semibold">Trạng thái</label>
                            <input
                                type="text"
                                className="form-control"
                                value={selectedBooking?.status}
                                disabled
                            />
                        </div>
                    </Modal.Body>

                    <Modal.Footer>
                        <Button variant="secondary" onClick={() => setShowModalChangeBooking(false)}>
                            Đóng
                        </Button>
                        <Button variant="primary" onClick={handleSaveChanges}>
                            Lưu tên tài xế
                        </Button>
                    </Modal.Footer>
                </Modal>
            )}
            <Modal show={showConfirm} onHide={() => setShowConfirm(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Xác nhận hủy đơn booking</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    Nếu bạn hủy đơn booking của xe này, Bạn sẽ được hoàn trả số tiền đã thanh toán theo quy định của chúng tôi.
                    <div>Bạn có muốn xác nhận hủy đơn</div>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowConfirm(false)}>
                        Thoát
                    </Button>
                    <Button variant="primary" onClick={() => {
                        setShowConfirm(false)
                        handleCancelBooking(selectedBookingId)
                    }}>
                        Xác nhận
                    </Button>
                </Modal.Footer>
            </Modal>
            {showToast && (
                <div
                    className="position-fixed top-0 end-0 p-3"
                    style={{ zIndex: 9999 }}
                >
                    <div className="toast show align-items-center text-bg-success border-0">
                        <div className="d-flex">
                            <div className="toast-body">
                                {toastMessage}
                            </div>
                            <button
                                type="button"
                                className="btn-close btn-close-white me-2 m-auto"
                                aria-label="Close"
                                onClick={() => setShowToast(false)}
                            ></button>
                        </div>
                    </div>
                </div>
            )}
            {showErrorToast && (
                <div
                    className="position-fixed top-0 end-0 p-3"
                    style={{ zIndex: 9999 }}
                >
                    <div className="toast show align-items-center text-bg-danger border-0">
                        <div className="d-flex">
                            <div className="toast-body">
                                {toastMessage}
                            </div>
                            <button
                                type="button"
                                className="btn-close btn-close-white me-2 m-auto"
                                aria-label="Close"
                                onClick={() => setShowToast(false)}
                            ></button>
                        </div>
                    </div>
                </div>
            )}
            <Footer />
        </div>
    );
}

export default ListBooking;

