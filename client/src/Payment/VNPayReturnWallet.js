import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import NavigationBar from "../Component/NavigationBar";
import Footer from "../Component/Footer";

function VNPayReturnWallet() {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);

  const userId = queryParams.get("userId");
  const amount = queryParams.get("amount");
  const depositSuccess = queryParams.get("depositSuccess") === "true";
  const transactionRef = queryParams.get("transactionRef");

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        if (!userId) {
          setError("Thiếu thông tin người dùng.");
          return;
        }

        const res = await axios.get(`http://localhost:9999/users/getUserById/${userId}`);
        setUser(res.data.data);

        if (depositSuccess) {
          setSuccess(true);
        } else {
          setError("Giao dịch không thành công.");
        }
      } catch (err) {
        console.error("VNPay Wallet Return Error:", err);
        setError("Lỗi khi xác nhận người dùng.");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [userId, depositSuccess]);

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount);

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status" />
        <p className="mt-2">Đang xử lý giao dịch...</p>
      </div>
    );
  }

  return (
    <div>
      {user?._id ? (
        <NavigationBar primaryButtonLink="#footer" id={user._id} />
      ) : (
        <NavigationBar primaryButtonLink="#footer" />
      )}

      <div className="py-5 text-center container-fluid mt-4 bg-light">
        {!success ? (
          <div>
            <div className="mb-4 text-danger">
              <i className="fas fa-times-circle fa-3x" />
              <h2 className="mt-3">Nạp tiền thất bại</h2>
              <p>{error || "Đã xảy ra lỗi trong quá trình nạp tiền"}</p>
            </div>
            <button
              className="btn btn-outline-danger"
              onClick={() => navigate(`/profile/${userId}`)}
            >
              <i className="fas fa-arrow-left me-2"></i>
              Quay lại trang cá nhân
            </button>
          </div>
        ) : (
          <div>
            <div className="mb-2">
              <div className="bg-success bg-opacity-10 text-success rounded-circle d-inline-flex align-items-center justify-content-center p-3">
                <i className="fas fa-check-circle" style={{ fontSize: "2.5rem" }} />
              </div>
            </div>
            <h2 className="fw-bold mb-1 text-success">Nạp tiền thành công!</h2>
            <p className="lead mb-2">Cảm ơn bạn đã sử dụng VNPay.</p>

            <div className="card border-0 shadow-sm mx-auto mb-4" style={{ maxWidth: "500px" }}>
              <div className="card-body text-start">
                <h5 className="fw-bold mb-3 text-primary">
                  <i className="fas fa-wallet me-2" />
                  Thông tin giao dịch
                </h5>
                <div className="row mb-1">
                  <div className="col-6">
                    <p className="fw-bold mb-1">
                      <i className="fas fa-hashtag me-2"></i>
                      Mã giao dịch
                    </p>
                    <p>{transactionRef}</p>
                  </div>
                  <div className="col-6">
                    <p className="fw-bold mb-1">
                      <i className="far fa-calendar me-2"></i>
                      Ngày giao dịch
                    </p>
                    <p>{new Date().toLocaleDateString("vi-VN")}</p>
                  </div>
                </div>
                <div className="mb-3">
                  <p className="fw-bold mb-1">
                    <i className="fas fa-user me-2"></i>
                    Tài khoản
                  </p>
                  <p>{user?.email}</p>
                </div>
                <div className="row mb-3">
                  <div className="col-6">
                    <p className="fw-bold mb-1">
                      <i className="fas fa-money-bill-wave me-2"></i>
                      Số tiền nạp
                    </p>
                    <p className="text-success">{formatCurrency(amount)}</p>
                  </div>
                  <div className="col-6">
                    <p className="fw-bold mb-1">
                      <i className="fas fa-wallet me-2"></i>
                      Số dư mới
                    </p>
                    <p className="text-primary">{formatCurrency(user?.wallet)}</p>
                  </div>
                </div>
                <hr />
                <div className="d-flex justify-content-between">
                  <h5 className="mb-0">
                    <i className="fas fa-info-circle me-2"></i>
                    Trạng thái
                  </h5>
                  <h4 className="mb-0 text-success">
                    <i className="fas fa-check-circle me-2"></i>
                    Thành công
                  </h4>
                </div>
              </div>
            </div>

            <div className="d-flex justify-content-center gap-3">
              <button
                className="btn btn-outline-primary px-4 py-2"
                onClick={() => navigate("/")}
              >
                <i className="fas fa-home me-2" />
                Về trang chủ
              </button>
              <button
                className="btn btn-primary px-4 py-2"
                onClick={() => navigate(`/profile/${userId}`)}
              >
                <i className="fas fa-user me-2" />
                Xem tài khoản
              </button>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}

export default VNPayReturnWallet;
