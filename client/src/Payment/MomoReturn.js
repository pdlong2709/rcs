import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import NavigationBar from "../Component/NavigationBar";
import Footer from "../Component/Footer";
import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

function MomoReturn() {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);

  const status = queryParams.get("status");
  const resultCode = queryParams.get("resultCode");
  const bookingId = queryParams.get("bookingId");
  const amount = queryParams.get("amount");
  const errorMessage = queryParams.get("message");

  const [user, setUser] = useState(null);
  const [bookingDetails, setBookingDetails] = useState(null);
  const [car, setCar] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const userData = localStorage.getItem("user");
      if (userData) setUser(JSON.parse(userData));
    } catch (err) {
      setError("Không thể đọc dữ liệu người dùng");
      setLoading(false);
      return;
    }

    const isSuccess = status === "success" || resultCode === "0";

    if (!bookingId || !isSuccess) {
      setError(
        errorMessage || "Thiếu thông tin giao dịch hoặc giao dịch thất bại"
      );
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) throw new Error("Thiếu token xác thực");

        const bookingRes = await axios.get(
          `http://localhost:9999/bookings/booking/${bookingId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setBookingDetails(bookingRes.data.data);

        const carRes = await axios.get(
          `http://localhost:9999/cars/${bookingRes.data.data.car}`
        );

        setCar(carRes.data.data);
      } catch (err) {
        console.error("Error fetching booking/car:", err);
        setError(
          "Không thể tải thông tin đơn hàng. Vui lòng kiểm tra lịch sử."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [status, resultCode, bookingId]);

  const formatDateTime = (date) => {
    try {
      const d = new Date(date);
      return isNaN(d.getTime()) ? "N/A" : d.toLocaleString("vi-VN");
    } catch {
      return "N/A";
    }
  };

  const formatAmount = (val) => {
    try {
      const num = Number(val || 0);
      return isNaN(num) ? "0" : num.toLocaleString("vi-VN");
    } catch {
      return "0";
    }
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status" />
        <p className="mt-3">Đang tải thông tin giao dịch...</p>
      </div>
    );
  }

  return (
    <>
      <NavigationBar id={user?._id} />
      <div className="py-5 text-center container-fluid mt-4 bg-light">
        {error ? (
          <div>
            <div className="mb-4 text-danger">
              <i className="fas fa-times-circle fa-3x"></i>
              <h2 className="mt-3">Thanh toán thất bại</h2>
              <p>{error}</p>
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
            <p className="lead mb-2">Cảm ơn bạn đã thanh toán qua MoMo.</p>

            <div
              className="card border-0 shadow-sm mx-auto mb-4"
              style={{ maxWidth: "500px" }}
            >
              <div className="card-body text-start">
                <h5 className="fw-bold mb-3 text-primary">
                  <i className="fas fa-file-alt me-2"></i>Thông tin đặt xe
                </h5>
                <div className="row mb-1">
                  <div className="col-6">
                    <p className="fw-bold mb-1">
                      <i className="fas fa-hashtag me-2"></i>Mã đặt xe
                    </p>
                    <p>MO-{bookingDetails?.transactionRef}</p>
                  </div>
                  <div className="col-6">
                    <p className="fw-bold mb-1">
                      <i className="fas fa-car me-2"></i>Xe thuê
                    </p>
                    <p>{car?.name || "Đang cập nhật..."}</p>
                  </div>
                </div>
                <div className="row mb-3">
                  <div className="col-6">
                    <p className="fw-bold mb-1">
                      <i className="far fa-calendar me-2"></i>Ngày đặt
                    </p>
                    <p>
                      {new Date(bookingDetails.startDate).toLocaleDateString(
                        "vi-VN"
                      )}
                    </p>
                  </div>
                  <div className="col-6">
                    <p className="fw-bold mb-1">
                      <i className="fas fa-clock me-2"></i>Nhận xe
                    </p>
                    <p>{formatDateTime(bookingDetails?.startDate)}</p>
                  </div>
                </div>
                <div className="row mb-3">
                  <div className="col-6">
                    <p className="fw-bold mb-1">
                      <i className="far fa-calendar me-2"></i>Ngày trả
                    </p>
                    <p>
                      {new Date(bookingDetails.endDate).toLocaleDateString(
                        "vi-VN"
                      )}
                    </p>
                  </div>
                  <div className="col-6">
                    <p className="fw-bold mb-1">
                      <i className="fas fa-clock me-2"></i>Trả xe
                    </p>
                    <p>{formatDateTime(bookingDetails?.endDate)}</p>
                  </div>
                </div>
                <div className="mb-3">
                  <p className="fw-bold mb-1">
                    <i className="fas fa-map-marker-alt me-2"></i>Địa điểm nhận
                    xe
                  </p>
                  <p>{bookingDetails?.pickupLocation || "Không rõ"}</p>
                </div>
                <hr />
                <div className="d-flex justify-content-between">
                  <h5 className="mb-0">
                    <i className="fas fa-money-bill-wave me-2"></i>Tổng thanh
                    toán
                  </h5>
                  <h4 className="mb-0 text-primary">
                    {formatAmount(amount)} VND
                  </h4>
                </div>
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
    </>
  );
}

export default MomoReturn;
