import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import NavigationBar from "../Component/NavigationBar";
import Footer from "../Component/Footer";
import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

function WalletReturn() {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);

  const depositSuccess = queryParams.get("depositSuccess") === "true";
  const bookingId = queryParams.get("bookingId");
  const amount = queryParams.get("amount");

  const [bookingDetails, setBookingDetails] = useState(null);
  const [car, setCar] = useState(null);
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userJSON = localStorage.getItem("user");
    const storedUser = userJSON ? JSON.parse(userJSON) : null;
    setUser(storedUser);

    if (!depositSuccess || !bookingId || !amount) {
      setError("Thiếu thông tin giao dịch");
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        const bookingRes = await axios.get(
          `http://localhost:9999/bookings/booking/${bookingId}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );
        setBookingDetails(bookingRes.data.data);

        const carRes = await axios.get(
          `http://localhost:9999/cars/${bookingRes.data.data.car}`
        );
        setCar(carRes.data.data);

        setLoading(false);
      } catch (err) {
        setError("Không thể lấy thông tin đơn hàng");
        setLoading(false);
      }
    };

    fetchData();
  }, [depositSuccess, bookingId, amount]);

  const formatDateTime = (dateStr) => {
    if (!dateStr) return "N/A";
    const date = new Date(dateStr);
    return date.toLocaleString("vi-VN");
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div>
      <NavigationBar id={user?._id} primaryButtonLink="#footer" />
      <div className="py-5 text-center container-fluid mt-4 bg-light">
        {error || !depositSuccess ? (
          <div>
            <div className="mb-4 text-danger">
              <i className="fas fa-times-circle fa-3x"></i>
              <h2 className="mt-3">Thanh toán thất bại</h2>
              <p>{error || "Giao dịch ví thất bại hoặc bị hủy"}</p>
            </div>
            <button
              className="btn btn-outline-danger"
              onClick={() => navigate("/")}
            >
              <i className="fas fa-arrow-left me-2"></i> Quay lại trang chủ
            </button>
          </div>
        ) : (
          <div>
            <div className="mb-2">
              <div className="bg-success bg-opacity-10 text-success rounded-circle d-inline-flex align-items-center justify-content-center p-3">
                <i
                  className="fas fa-check-circle"
                  style={{ fontSize: "2.5rem" }}
                ></i>
              </div>
            </div>
            <h2 className="fw-bold mb-1 text-success">Đặt xe thành công!</h2>
            <p className="lead mb-2">Bạn đã thanh toán bằng số dư trong ví.</p>

            <div
              className="card border-0 shadow-sm mx-auto mb-4"
              style={{ maxWidth: "500px" }}
            >
              <div className="card-body text-start">
                <h5 className="fw-bold mb-3 text-primary">
                  <i className="fas fa-file-alt me-2"></i>Thông tin đặt xe
                </h5>
                {bookingDetails && car && (
                  <>
                    <div className="row mb-1">
                      <div className="col-6">
                        <p className="fw-bold mb-1">
                          <i className="fas fa-hashtag me-2"></i>Mã đặt xe
                        </p>
                        <p>WL-{bookingDetails.transactionRef}</p>
                      </div>
                      <div className="col-6">
                        <p className="fw-bold mb-1">
                          <i className="fas fa-car me-2"></i>Xe thuê
                        </p>
                        <p>{car.name}</p>
                      </div>
                    </div>
                    <div className="row mb-3">
                      <div className="col-6">
                        <p className="fw-bold mb-1">
                          <i className="far fa-calendar me-2"></i>Ngày đặt
                        </p>
                        <p>{new Date(bookingDetails.startDate).toLocaleDateString()}</p>
                      </div>
                      <div className="col-6">
                        <p className="fw-bold mb-1">
                          <i className="fas fa-clock me-2"></i>Nhận xe
                        </p>
                        <p>{formatDateTime(bookingDetails.startDate)}</p>
                      </div>
                    </div>
                    <div className="row mb-3">
                      <div className="col-6">
                        <p className="fw-bold mb-1">
                          <i className="far fa-calendar me-2"></i>Ngày trả
                        </p>
                        <p>{new Date(bookingDetails.endDate).toLocaleDateString()}</p>
                      </div>
                      <div className="col-6">
                        <p className="fw-bold mb-1">
                          <i className="fas fa-clock me-2"></i>Trả xe
                        </p>
                        <p>{formatDateTime(bookingDetails.endDate)}</p>
                      </div>
                    </div>
                    <div className="mb-3">
                      <p className="fw-bold mb-1">
                        <i className="fas fa-map-marker-alt me-2"></i>Địa điểm nhận xe
                      </p>
                      <p>{bookingDetails.pickupLocation || "Không rõ"}</p>
                    </div>
                    <hr />
                    <div className="d-flex justify-content-between">
                      <h5 className="mb-0">
                        <i className="fas fa-wallet me-2"></i>Tổng thanh toán
                      </h5>
                      <h4 className="mb-0 text-primary">
                        {amount ? Number(amount).toLocaleString() : "N/A"} VND
                      </h4>
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="d-flex justify-content-center gap-3">
              <button
                className="btn btn-outline-primary px-4 py-2"
                onClick={() => navigate("/")}
              >
                <i className="fas fa-home me-2"></i>Về trang chủ
              </button>
              <button
                className="btn btn-primary px-4 py-2"
                onClick={() => navigate("/bookings")}
              >
                <i className="fas fa-list me-2"></i>Xem lịch sử đặt xe
              </button>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}

export default WalletReturn;
