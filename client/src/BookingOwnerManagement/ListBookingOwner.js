import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "@fortawesome/fontawesome-free/css/all.min.css";
import NavigationBar from "../Component/NavigationBar";
import Footer from "../Component/Footer";
import axios from "axios";
import { Container, Row, Col, Card, Spinner, Badge, Button, Modal } from "react-bootstrap";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import Pagination from "../Vehicle/Pagination";
import "./style.css";
import { BASE_API_URL } from '../utils/environment';
import { BookingStatus, CarStatus, ReturnCode } from '../utils/EnumCode';

function ListBookingOwner() {
    const [bookings, setBookings] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [limit, setLimit] = useState(6);
    const [status, setStatus] = useState('');
    const [loading, setLoading] = useState(true);
    const [ownerCarList, setOwnerCarList] = useState([]);
    const [showToast, setShowToast] = useState(false);
    const [showErrorToast, setShowErrorToast] = useState(false);
    const [toastMessage, setToastMessage] = useState("");
    const [showConfirm, setShowConfirm] = useState(false);
    const [selectedBookingId, setSelectedBookingId] = useState(null);

    const navigate = useNavigate();
    const { id } = useParams();
    const location = useLocation();
    const param = new URLSearchParams(location.search);
    // const carSearch = param.get('car');

    const [carFilter, setCarFilter] = useState('');

    const handleEditClick = () => { }
    const goToCarDetail = (id) => {
        navigate(`/owner/car/${id}`)
    }
    const handleCancelBooking = async (bookingId) => {
        try {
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
            handleShowErrorToast(error.message)
            console.error("Lỗi khi huỷ booking:", error);
        }
    };

    const handleConfirmBooking = async (bookingId, bookingStatus) => {
        try {
            await axios.put(`http://localhost:9999/bookings/${bookingId}/confirm`, { status: BookingStatus.CONFIRMED }, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                    "Content-Type": "application/json",
                },
            }); // hoặc PATCH
            // Cách 1: Tải lại danh sách
            setBookings(prev =>
                prev.map(b => b._id === bookingId ? { ...b, status: BookingStatus.CONFIRMED, car: { ...b.car, status: CarStatus.AVAILABLE } } : b)
            );
            showSuccessToast("Xác nhận booking thành công!");
        } catch (error) {
            handleShowErrorToast(error.message)
        }
    }

    const handleCompleteBooking = async (bookingId, bookingStatus) => {
        try {
            await axios.put(`http://localhost:9999/bookings/${bookingId}/complete`, { status: bookingStatus }, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                    "Content-Type": "application/json",
                },
            }); // hoặc PATCH
            // Cách 1: Tải lại danh sách
            setBookings(prev =>
                prev.map(b => b._id === bookingId ? { ...b, status: BookingStatus.COMPLETED, car: { ...b.car, status: CarStatus.MAINTENANCE } } : b)
            );
            showSuccessToast("Xác nhận hoàn thành booking thành công!");
        } catch (error) {
            handleShowErrorToast(error.message)
        }
    }

    const handelUpdateCarStatus = async (booking ,status) =>{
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

    const handleClose = () => setShowConfirm(false);
    const handleShow = () => setShowConfirm(true);

    useEffect(() => {
        const fetchBooking = async () => {
            setLoading(true);
            try {
                const params = {
                    page: currentPage,
                    limit,
                }
                if (status) params.status = status;
                if (carFilter) params.car = carFilter;
                const queryString = new URLSearchParams(params).toString();

                const response = await axios.get(`${BASE_API_URL}/bookings/owner/${id}?${queryString}`);
                if (response.data.returnCode === ReturnCode.SUCCESS) {
                    setBookings(response.data.data.bookings);
                    setTotalPages(response.data.data.totalPages);
                }
            } catch (error) {
                handleShowErrorToast(error.message)
            } finally {
                setLoading(false);
            }
        }

        const fetchCarlist = async () => {
            try {
                const response = await axios.get(`${BASE_API_URL}/owners/getCarOfOwner/${id}`);
                if (response.data.returnCode == ReturnCode.SUCCESS) {
                    setOwnerCarList(response.data.data.map(owner => owner.car));
                }
            } catch (error) {
                handleShowErrorToast(error.message)
            }
        }

        fetchBooking();
        fetchCarlist();
    }, [id, currentPage, status, carFilter])
    return (
        <div>
            {id ? (
                <NavigationBar primaryButtonLink="#footer" id={id} />
            ) : (
                <NavigationBar primaryButtonLink="#footer" />
            )}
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
                    <Col md={3} className="mb-3">
                        <label className="form-label fw-semibold">Trạng thái</label>
                        <select
                            className="form-select"
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                        >
                            <option value="">Tất cả</option>
                            <option value="completed">completed</option>
                            <option value="confirmed">confirmed</option>
                            <option value="pending">pending</option>
                            <option value="cancelled">cancelled</option>
                        </select>
                    </Col>
                    <Col md={3} className="mb-3">
                        <label className="form-label fw-semibold">Xe</label>
                        <select
                            className="form-select"
                            value={carFilter}
                            onChange={(e) => setCarFilter(e.target.value)}
                        >
                            <option value="">Tất cả</option>
                            {ownerCarList.map((car, index) => (
                                <option key={index} value={car._id}>{car.name}</option>
                            ))}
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
                                                        fluid='true'
                                                        rounded='true'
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
                                                    Từ: {booking.startDate} <br />
                                                    Đến: {booking.endDate}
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
                                                        booking.status === BookingStatus.CONFIRMED ? "success"
                                                            : booking.status === BookingStatus.PENDING ? "secondary"
                                                                : booking.status === BookingStatus.COMPLETED ? "primary"
                                                                    : booking.status === BookingStatus.CANCELLED ? "danger"
                                                                        : booking.status === BookingStatus.PAID ? "warning"
                                                                            : 'dark'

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
                                                {(booking.status == BookingStatus.PAID) && (
                                                    <Button
                                                        variant="success"
                                                        size="sm"
                                                        onClick={() => {
                                                            handleConfirmBooking(booking._id);
                                                        }}
                                                    >
                                                        <i className="fas fa-check me-1"></i> Confirm
                                                    </Button>
                                                )}
                                                {(booking.status == BookingStatus.PAID) && (
                                                    <Button
                                                        variant="danger"
                                                        size="sm"
                                                        onClick={() => {
                                                            setSelectedBookingId(booking._id);
                                                            handleShow()
                                                        }}
                                                    >
                                                        <i className="fas fa-times me-1"></i> Cancel
                                                    </Button>
                                                )}
                                                {(booking.status == BookingStatus.CONFIRMED &&
                                                    booking.car.status == CarStatus.RETURNED) && (
                                                        <Button
                                                            variant="primary"
                                                            size="sm"
                                                            onClick={() => {
                                                                handleCompleteBooking(booking._id, BookingStatus.COMPLETED);
                                                            }}
                                                        >
                                                            <i className="fas fa-check me-1"></i> Completed
                                                        </Button>
                                                    )}
                                                {(booking.status == BookingStatus.COMPLETED &&
                                                    booking.car.status == CarStatus.MAINTENANCE
                                                ) && (
                                                        <Button
                                                            variant="primary"
                                                            size="sm"
                                                            onClick={() => {
                                                                handelUpdateCarStatus(booking, CarStatus.INACTIVE);
                                                            }}
                                                        >
                                                            <i className="fas fa-check me-1"></i> Confirm Return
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
                <Modal show={showConfirm} onHide={handleClose}>
                    <Modal.Header closeButton>
                        <Modal.Title>Xác nhận hủy đơn booking</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        Nếu bạn hủy đơn booking của xe này, hệ thống sẽ hoàn trả 100% tiền do người đặt đã thanh toán.
                        <div>Bạn có muốn xác nhận hủy đơn</div>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={handleClose}>
                            Thoát
                        </Button>
                        <Button variant="primary" onClick={() => {
                            handleClose()
                            handleCancelBooking(selectedBookingId)
                        }}>
                            Xác nhận
                        </Button>
                    </Modal.Footer>
                </Modal>
            </Container>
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
        </div>
    )
}

export default ListBookingOwner