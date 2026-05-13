import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { useLocation, useNavigate } from "react-router-dom";
import NavigationBar from "../Component/NavigationBar";
import Footer from "../Component/Footer";
import axios from "axios";

const BookingProcess = () => {
  const [activeTab, setActiveTab] = useState("booking");
  const navigate = useNavigate();
  const { state } = useLocation();
  const { id, car, bookingDetails, totalPrice } = state || {};
  const [selectedPayment, setSelectedPayment] = useState("momo");
  const [isProcessing, setIsProcessing] = useState(false);
  const [user, setUser] = useState();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [activeTab]);

  useEffect(() => {
    if (!car || !bookingDetails || !totalPrice) {
      navigate("/");
    }
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, [car, bookingDetails, totalPrice, navigate]);

  const formatPrice = (price) => {
    return (price / 1000).toFixed(0) + "000";
  };

  const calculateDays = (start, end) => {
    if (!start || !end) return 1;
    const startDate = new Date(start);
    const endDate = new Date(end);
    const diffTime = Math.abs(endDate - startDate);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const days = bookingDetails
    ? calculateDays(bookingDetails.startDate, bookingDetails.endDate)
    : 1;
  const deposit = car?.deposit || 0;

  const formatDateTime = (dateString) => {
    if (!dateString) return "N/A";
    const options = {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  const handleConfirmPayment = async () => {
    if (isProcessing) return;

    try {
      setIsProcessing(true);
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user) {
        alert("Vui lòng đăng nhập để thanh toán");
        navigate("/login");
        return;
      }

      if (!car?._id || !bookingDetails?.startDate || !bookingDetails?.endDate) {
        alert("Thông tin đặt xe không hợp lệ");
        return;
      }

      const paymentAmount = Number(totalPrice) + Number(deposit);
      if (isNaN(paymentAmount) || paymentAmount <= 0) {
        alert("Số tiền thanh toán không hợp lệ");
        return;
      }

      const validPaymentMethods = ["momo", "vnpay", "wallet"];
      if (!selectedPayment || !validPaymentMethods.includes(selectedPayment)) {
        alert("Phương thức thanh toán không hợp lệ");
        return;
      }

      const paymentData = {
        amount: paymentAmount,
        userId: user._id,
        carId: car._id,
        startDate: bookingDetails.startDate,
        endDate: bookingDetails.endDate,
        pickupLocation: bookingDetails.pickupLocation,
        driverInfo: user.name || "Không có thông tin tài xế",
        paymentMethod: selectedPayment,
      };

      let apiEndpoint;
      switch (selectedPayment) {
        case "momo":
          apiEndpoint = "http://localhost:9999/momo/create";
          break;
        case "vnpay":
          apiEndpoint = "http://localhost:9999/payments/create";
          break;
        case "wallet":
          apiEndpoint = "http://localhost:9999/wallets/create";

          break;
        default:
          throw new Error("Phương thức thanh toán không được hỗ trợ");
      }

      const response = await axios.post(apiEndpoint, paymentData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.data) {
        throw new Error("Không nhận được phản hồi từ server");
      }

      if (response.data.code === "00" || response.data.success) {
        const responseData = response.data.data || {};
        const bookingId = responseData.bookingId;
        const transactionRef =
          responseData.transactionRef || responseData.orderId;
        const amount = paymentAmount;

        localStorage.setItem(
          "currentBooking",
          JSON.stringify({
            bookingId,
            transactionRef,
            pickupLocation: bookingDetails.pickupLocation,
          })
        );

        if (selectedPayment === "wallet") {
          navigate(
            `/payment/wallet?depositSuccess=true&bookingId=${bookingId}&amount=${amount}`
          );
          return;
        }

        if (responseData.paymentUrl) {
          window.location.href = responseData.paymentUrl;
          return;
        }

        navigate("/booking-process/confirmation", {
          state: {
            car,
            bookingDetails: {
              ...bookingDetails,
              days,
              totalPrice: paymentAmount,
              deposit,
            },
          },
        });
      } else {
        throw new Error(
          response.data.message || "Có lỗi xảy ra khi tạo thanh toán"
        );
      }
    } catch (err) {
      console.error("Payment error:", err);
      alert(
        err.response?.data?.message || err.message || "Lỗi kết nối đến server"
      );
    } finally {
      setIsProcessing(false);
    }
  };

  if (!car || !bookingDetails || !totalPrice) {
    return <div className="text-center py-5">Đang tải thông tin...</div>;
  }

  return (
    <div className="bg-light min-vh-100 d-flex flex-column">
      <NavigationBar primaryButtonLink="#footer" id={id} />

      <main className="flex-grow-1 py-5">
        <div className="container">
          <div className="card shadow-sm rounded-3 overflow-hidden">
            <div className="bg-white p-4 border-bottom">
              <ul
                className="nav nav-tabs nav-justified"
                id="bookingTabs"
                role="tablist"
              >
                <li className="nav-item" role="presentation">
                  <button
                    className={`nav-link ${
                      activeTab === "booking" ? "active" : ""
                    }`}
                    id="booking-tab"
                    onClick={() => setActiveTab("booking")}
                  >
                    <i
                      className={`fas ${
                        activeTab === "booking"
                          ? "fa-calendar-check"
                          : "fa-calendar"
                      } me-2`}
                    ></i>
                    Thông tin đặt lịch
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button
                    className={`nav-link ${
                      activeTab === "payment" ? "active" : ""
                    }`}
                    id="payment-tab"
                    onClick={() => setActiveTab("payment")}
                    disabled={!bookingDetails}
                  >
                    <i className="fas fa-credit-card me-2"></i>
                    Thanh toán
                  </button>
                </li>
              </ul>
            </div>

            <div className="tab-content p-4 p-md-5 border-bottom">
              {activeTab === "booking" && (
                <div className="tab-pane fade show active">
                  <h3 className="mb-4 fw-bold text-primary-subtle">
                    <i className="fas fa-calendar-alt me-2"></i>
                    THÔNG TIN CHI TIẾT
                  </h3>

                  <div className="row mb-4 g-4">
                    <div className="col-md-4">
                      <div className="bg-light p-3 rounded-2 h-100">
                        <h6 className="text-primary mb-1 fw-bold">
                          <i className="fas fa-map-marker-alt me-2"></i>
                          Địa điểm nhận xe
                        </h6>
                        <p className="mb-0">
                          {bookingDetails.pickupLocation || "Chưa chọn"}
                        </p>
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="bg-light p-3 rounded-2 h-100">
                        <h6 className="text-primary mb-1 fw-bold">
                          <i className="fas fa-clock me-2"></i>
                          Ngày nhận xe
                        </h6>
                        <p className="mb-0">
                          {formatDateTime(bookingDetails.startDate)}
                        </p>
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="bg-light p-3 rounded-2 h-100">
                        <h6 className="text-primary mb-1 fw-bold">
                          <i className="fas fa-clock me-2"></i>
                          Ngày trả xe
                        </h6>
                        <p className="mb-0">
                          {formatDateTime(bookingDetails.endDate)}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="card border-0 shadow-sm mb-4">
                    <div className="card-body p-4">
                      <div className="row">
                        <div className="col-md-6">
                          <div className="w-75 m-auto">
                            <img
                              src={car.image?.url}
                              alt={car.name}
                              className="img-fluid rounded-3"
                            />
                          </div>
                          <div className="">
                            <h5 className="fw-bold mb-2 mt-3">{car.name}</h5>
                            <div className="d-flex align-items-center mb-1">
                              <span className="text-muted small">
                                <i className="fas fa-star text-warning me-1"></i>
                                Đánh giá: {car.feedbacks?.length || 0}
                              </span>
                            </div>
                            <p className="text-success fw-bold mb-1">
                              <i className="fas fa-tag me-1"></i>
                              {car.basePrice?.toLocaleString() || "0"} VND
                            </p>
                            <p className="text-muted small mb-1">
                              <i className="fas fa-map-marker-alt me-1"></i>
                              {car.address}
                            </p>
                          </div>
                          <div className="mb-1">
                            <div className="d-flex flex-column">
                              <span className="badge bg-success bg-opacity-10 text-success mb-1 align-self-start">
                                <i className="fas fa-check-circle me-1"></i>
                                Có sẵn
                              </span>
                              <div className="">
                                <span className="fw-bold me-2">
                                  <i className="fas fa-users me-1"></i>
                                  Số chỗ:
                                </span>
                                <span className="">{car.seats || 4}</span>
                              </div>
                              <div className="">
                                <span className="fw-bold me-2">
                                  <i className="fas fa-car me-1"></i>
                                  Model:
                                </span>
                                <span className="">{car.model || "Sedan"}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="card border-0 shadow-sm pt-0">
                            <div className="card-header bg-white border-0 py-3">
                              <h4 className="fw-bold mb-0 text-success">
                                <i className="fas fa-file-invoice-dollar me-2"></i>
                                Tổng tiền
                              </h4>
                            </div>
                            <div className="card-body">
                              <div className="row mb-3">
                                <div className="col-md-6">
                                  <div className="d-flex justify-content-between mb-2">
                                    <span className="fw-bold">
                                      Số ngày thuê:
                                    </span>
                                    <span className="">{days}</span>
                                  </div>
                                  <div className="d-flex justify-content-between">
                                    <span className="fw-bold">
                                      Giá thuê/ngày:
                                    </span>
                                    <span className="">
                                      {car.basePrice?.toLocaleString() || "0"}{" "}
                                      VND
                                    </span>
                                  </div>
                                </div>
                                <div className="col-md-6">
                                  <div className="d-flex justify-content-between">
                                    <span className="fw-bold">
                                      Số lượng xe:
                                    </span>
                                    <span className="">
                                      {bookingDetails.quantity || 1}
                                    </span>
                                  </div>
                                </div>
                              </div>
                              <hr />
                              <div className="d-flex justify-content-between align-items-center mb-2">
                                <h5 className="mb-0 fw-bold">Tiền thuê xe:</h5>
                                <h4 className="mb-0 fw-bold text-danger">
                                  {Number(totalPrice).toLocaleString()} VND
                                </h4>
                              </div>
                              <div className="d-flex justify-content-between align-items-center mb-2">
                                <h5 className="mb-0 fw-bold">Tiền cọc:</h5>
                                <h4 className="mb-0 fw-bold text-danger">
                                  {deposit.toLocaleString()} VND
                                </h4>
                              </div>
                              <hr />
                              <div className="d-flex justify-content-between align-items-center">
                                <h4 className="mb-0">Tổng tiền phải trả:</h4>
                                <h3 className="mb-0 text-primary">
                                  {(
                                    Number(totalPrice) + Number(deposit)
                                  ).toLocaleString()}{" "}
                                  VND
                                </h3>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="d-flex justify-content-between align-items-center mt-5">
                    <button
                      className="btn btn-outline-secondary px-4 py-2"
                      onClick={() => navigate(-1)}
                    >
                      <i className="fas fa-arrow-left me-2"></i>Quay lại
                    </button>
                    <button
                      className="btn btn-primary px-4 py-2"
                      onClick={() => setActiveTab("payment")}
                    >
                      Tiến hành thanh toán
                      <i className="fas fa-arrow-right ms-2"></i>
                    </button>
                  </div>
                </div>
              )}

              {activeTab === "payment" && (
                <div className="tab-pane fade show active">
                  <h3 className="mb-4 fw-bold text-primary">
                    <i className="fas fa-credit-card me-2"></i>
                    Phương thức thanh toán
                  </h3>

                  <div className="row">
                    <div className="col-lg-8">
                      <div className="card border-0 shadow-sm mb-4">
                        <div className="card-header bg-white border-0 py-3">
                          <h5 className="fw-bold mb-0 text-uppercase">
                            <i className="fas fa-wallet me-2 text-warning"></i>
                            Chọn phương thức thanh toán
                          </h5>
                        </div>
                        <div className="card-body p-0">
                          <div className="list-group list-group-flush">
                            <label
                              className={`list-group-item d-flex align-items-center py-3 ${
                                selectedPayment === "momo"
                                  ? "active bg-light-primary"
                                  : ""
                              }`}
                            >
                              <input
                                type="radio"
                                name="paymentMethod"
                                className="form-check-input flex-shrink-0 me-3"
                                value="momo"
                                checked={selectedPayment === "momo"}
                                onChange={() => setSelectedPayment("momo")}
                              />
                              <div className="d-flex align-items-center w-100">
                                <img
                                  src="https://play-lh.googleusercontent.com/uCtnppeJ9ENYdJaSL5av-ZL1ZM1f3b35u9k8EOEjK3ZdyG509_2osbXGH5qzXVmoFv0"
                                  alt="Momo"
                                  className="me-3"
                                  style={{
                                    width: "40px",
                                    height: "40px",
                                    objectFit: "contain",
                                  }}
                                />
                                <div className="flex-grow-1">
                                  <div className="d-flex justify-content-between align-items-center">
                                    <h6 className="mb-0 fw-bold">Ví Momo</h6>
                                    <div className="d-flex">
                                      <span className="badge bg-warning rounded-pill px-2 py-1">
                                        <small>Nhanh chóng</small>
                                      </span>
                                    </div>
                                  </div>
                                  <p className="mb-0 small text-muted">
                                    Thanh toán nhanh chóng qua ví Momo
                                  </p>
                                </div>
                                <i className="fas fa-chevron-right text-muted ms-2"></i>
                              </div>
                            </label>

                            <label
                              className={`list-group-item d-flex align-items-center py-3 ${
                                selectedPayment === "vnpay"
                                  ? "active bg-light-primary"
                                  : ""
                              }`}
                            >
                              <input
                                type="radio"
                                name="paymentMethod"
                                className="form-check-input flex-shrink-0 me-3"
                                value="vnpay"
                                checked={selectedPayment === "vnpay"}
                                onChange={() => setSelectedPayment("vnpay")}
                              />
                              <div className="d-flex align-items-center w-100">
                                <img
                                  src="https://cdn.haitrieu.com/wp-content/uploads/2022/10/Logo-VNPAY-QR-1.png"
                                  alt="VNPay"
                                  className="me-3"
                                  style={{
                                    width: "40px",
                                    height: "40px",
                                    objectFit: "contain",
                                  }}
                                />
                                <div className="flex-grow-1">
                                  <div className="d-flex justify-content-between align-items-center">
                                    <h6 className="mb-0 fw-bold">VNPay</h6>
                                    <div className="d-flex">
                                      <span className="badge bg-success rounded-pill px-2 py-1">
                                        <small>Bảo mật</small>
                                      </span>
                                    </div>
                                  </div>
                                  <p className="mb-0 small text-muted">
                                    Thanh toán qua cổng VNPay
                                  </p>
                                </div>
                                <i className="fas fa-chevron-right text-muted ms-2"></i>
                              </div>
                            </label>

                            <label
                              className={`list-group-item d-flex align-items-center py-3 ${
                                selectedPayment === "wallet"
                                  ? "active bg-light-primary"
                                  : ""
                              }`}
                            >
                              <input
                                type="radio"
                                name="paymentMethod"
                                className="form-check-input flex-shrink-0 me-3"
                                value="wallet"
                                checked={selectedPayment === "wallet"}
                                onChange={() => setSelectedPayment("wallet")}
                              />
                              <div className="d-flex align-items-center w-100">
                                <div
                                  className="bg-light rounded-circle d-flex align-items-center justify-content-center me-3"
                                  style={{ width: "40px", height: "40px" }}
                                >
                                  <i className="fas fa-wallet text-primary"></i>
                                </div>
                                <div className="flex-grow-1">
                                  <div className="d-flex justify-content-between align-items-center">
                                    <h6 className="mb-0 fw-bold">Ví điện tử</h6>
                                    <div className="d-flex">
                                      <span className="badge bg-info rounded-pill px-2 py-1">
                                        <small>Tiện lợi</small>
                                      </span>
                                    </div>
                                  </div>
                                  <p className="mb-0 small text-muted">
                                    Số dư hiện tại của bạn là:{" "}
                                    {user.wallet.toLocaleString("vi-VN")} ₫
                                  </p>
                                </div>
                                <i className="fas fa-chevron-right text-muted ms-2"></i>
                              </div>
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="col-lg-4">
                      <div
                        className="card border-0 shadow-sm sticky-top"
                        style={{ top: "20px" }}
                      >
                        <div className="card-header bg-white border-0 py-3">
                          <h5 className="fw-bold mb-0 text-uppercase">
                            <i className="fas fa-receipt me-2 text-primary"></i>
                            Tóm tắt đơn hàng
                          </h5>
                        </div>
                        <div className="card-body">
                          <div className="d-flex justify-content-between mb-2">
                            <span className="text-muted">Tiền thuê xe:</span>
                            <span className="fw-bold">
                              {Number(totalPrice)?.toLocaleString() || "0"} ₫
                            </span>
                          </div>
                          <div className="d-flex justify-content-between mb-2">
                            <span className="text-muted">Phí đặt cọc:</span>
                            <span className="fw-bold">
                              {deposit.toLocaleString()} ₫
                            </span>
                          </div>
                          <hr />
                          <div className="d-flex justify-content-between mb-3">
                            <h5 className="mb-0">Tổng cộng:</h5>
                            <h4 className="mb-0 text-primary">
                              {(
                                Number(totalPrice) + Number(deposit)
                              ).toLocaleString()}{" "}
                              ₫
                            </h4>
                          </div>
                          <button
                            className="btn btn-primary w-100 py-3 fw-bold rounded-pill"
                            onClick={handleConfirmPayment}
                            disabled={isProcessing}
                          >
                            {isProcessing ? (
                              <>
                                <span
                                  className="spinner-border spinner-border-sm me-2"
                                  role="status"
                                  aria-hidden="true"
                                ></span>
                                Đang xử lý...
                              </>
                            ) : (
                              <>
                                <i className="fas fa-lock me-2"></i>
                                Xác nhận thanh toán
                              </>
                            )}
                          </button>
                          <div className="mt-3 text-center">
                            <p className="small text-muted mt-2 mb-0">
                              <i className="fas fa-shield-alt me-1 text-success"></i>
                              Thanh toán an toàn & bảo mật
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default BookingProcess;
