import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import axios from "axios";
import NavigationBar from "../Component/NavigationBar";
import Footer from "../Component/Footer";

const Recharge = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [amount, setAmount] = useState(100000);
  const [paymentMethod, setPaymentMethod] = useState("vnpay");
  const [isLoading, setIsLoading] = useState(false);

  const presetAmounts = [
    { value: 50000, label: "50,000 VND" },
    { value: 100000, label: "100,000 VND" },
    { value: 200000, label: "200,000 VND" },
    { value: 500000, label: "500,000 VND" },
    { value: 1000000, label: "1,000,000 VND" },
    { value: 2000000, label: "2,000,000 VND" },
  ];

  const handleDeposit = async () => {
    if (!amount || amount < 10000) {
      alert("Số tiền nạp tối thiểu là 10,000 VND");
      return;
    }

    setIsLoading(true);
    try {
      const paymentData = {
        amount: amount.toString(),
        userId: id,
        startDate: new Date().toISOString(),
        endDate: new Date().toISOString(),
        driverInfo: "Nguyen Van A, DL123456",
      };

      let apiEndpoint = "";

      if (paymentMethod === "momo") {
        apiEndpoint = "http://localhost:9999/momo/create-momo-wallet";
      } else if (paymentMethod === "vnpay") {
        apiEndpoint = "http://localhost:9999/payments/create-wallet-deposit";
      } else {
        throw new Error("Phương thức thanh toán không hợp lệ.");
      }

      const response = await axios.post(apiEndpoint, paymentData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
      });

      if (response.data.code === "00" || response.data.success) {
        if (response.data.data?.paymentUrl) {
          window.location.href = response.data.data.paymentUrl;
        }
      } else {
        alert(response.data.message || "Có lỗi xảy ra khi tạo thanh toán");
      }
    } catch (error) {
      console.error("Lỗi khi tạo thanh toán:", error);
      alert("Có lỗi xảy ra khi tạo thanh toán. Vui lòng thử lại.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="pt-5" style={{ marginTop: "20px", overflowY: "hidden" }}>
      {id ? (
        <NavigationBar primaryButtonLink="#footer" id={id} />
      ) : (
        <NavigationBar primaryButtonLink="#footer" />
      )}
      <div className="row justify-content-center mb-3">
        <div className="col-md-10 row">
          <div className="col-lg-6 border p-2 rounded">
            <div className="card shadow-sm">
              <div className="card-header bg-primary text-white">
                <h4 className="mb-0">
                  <i className="fas fa-money-bill-wave me-2"></i>Nạp tiền vào
                  tài khoản
                </h4>
              </div>
            </div>
            <div className="card-body">
              <div className="mb-4">
                <h5 className="mb-3">Chọn số tiền cần nạp</h5>
                <div className="row g-2">
                  {presetAmounts.map((item) => (
                    <div className="col-6 col-md-4" key={item.value}>
                      <button
                        className={`btn w-100 ${
                          amount === item.value
                            ? "btn-primary"
                            : "btn-outline-primary"
                        }`}
                        onClick={() => setAmount(item.value)}
                      >
                        {item.label}
                      </button>
                    </div>
                  ))}
                </div>
                <div className="mt-3">
                  <label htmlFor="customAmount" className="form-label">
                    Hoặc nhập số tiền khác (VND)
                  </label>
                  <div className="input-group">
                    <input
                      type="number"
                      className="form-control"
                      id="customAmount"
                      min="10000"
                      step="10000"
                      value={amount}
                      onChange={(e) => setAmount(parseInt(e.target.value) || 0)}
                    />
                    <span className="input-group-text">VND</span>
                  </div>
                  <small className="text-muted">
                    Số tiền tối thiểu: 10,000 VND
                  </small>
                </div>
              </div>

              <div className="mb-4">
                <h5 className="mb-3">Phương thức thanh toán</h5>
                <div className="list-group">
                  <button
                    className={`list-group-item list-group-item-action ${
                      paymentMethod === "vnpay" ? "active" : ""
                    }`}
                    onClick={() => setPaymentMethod("vnpay")}
                  >
                    <div className="d-flex align-items-center">
                      <img
                        src="https://vinadesign.vn/uploads/images/2023/05/vnpay-logo-vinadesign-25-12-57-55.jpg"
                        alt="VNPay"
                        style={{ height: "30px", marginRight: "10px" }}
                      />
                      <span>VNPay</span>
                    </div>
                  </button>
                  <button
                    className={`list-group-item list-group-item-action ${
                      paymentMethod === "momo" ? "active" : ""
                    }`}
                    onClick={() => setPaymentMethod("momo")}
                  >
                    <div className="d-flex align-items-center">
                      <img
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnV4cUM7jBauINof35Yn_unOz976Iz5okV8A&s"
                        alt="MoMo"
                        style={{ height: "30px", marginRight: "10px" }}
                      />
                      <span>Ví điện tử MoMo</span>
                    </div>
                  </button>
                </div>
              </div>

              <div className="d-grid gap-2">
                <button
                  className="btn btn-success btn-lg"
                  onClick={handleDeposit}
                  disabled={isLoading}
                >
                  {isLoading ? (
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
                      <i className="fas fa-arrow-circle-down me-2"></i>Nạp{" "}
                      {amount.toLocaleString()} VND
                    </>
                  )}
                </button>
                <button
                  className="btn btn-outline-secondary"
                  onClick={() => navigate(`/profile/${id}`)}
                >
                  <i className="fas fa-times me-2"></i>Hủy bỏ
                </button>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="alert alert-info">
              <h6 className="alert-heading">
                <i className="fas fa-info-circle me-2"></i>Lưu ý khi nạp tiền
              </h6>
              <ul className="mb-0">
                <li>
                  Số tiền sẽ được cộng vào tài khoản ngay sau khi thanh toán
                  thành công
                </li>
                <li>Nếu gặp sự cố, vui lòng liên hệ bộ phận hỗ trợ</li>
                <li>Thời gian xử lý giao dịch có thể mất từ 1-5 phút</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <section id="footer">
        <Footer />
      </section>
    </div>
  );
};

export default Recharge;
