import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "@fortawesome/fontawesome-free/css/all.min.css";
import NavigationBar from "../Component/NavigationBar";
import { useNavigate, useParams } from "react-router-dom";
import Footer from "../Component/Footer";
import axios from "axios";

function ChangePassword() {
  const { id } = useParams();
  const [user, setUser] = useState({});
  const navigate = useNavigate();
  const [curPass, setCurPass] = useState("");
  const [password, setPassword] = useState("");
  const [repass, setRepass] = useState("");
  const [errors, setErrors] = useState({});
  const [showCurPass, setShowCurPass] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showRepass, setShowRepass] = useState(false);
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios
      .get(`http://localhost:9999/users/getUserById/${id}`)
      .then((res) => setUser(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  const validate = () => {
    const newErrors = {};
    if (!curPass) newErrors.currentPassword = "Vui lòng nhập mật khẩu hiện tại";
    if (!password) newErrors.newPassword = "Vui lòng nhập mật khẩu mới";
    else if (password.length < 6)
      newErrors.newPassword = "Mật khẩu phải có ít nhất 6 ký tự";
    if (password !== repass)
      newErrors.confirmPassword = "Mật khẩu xác nhận không khớp";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      const newPass = { curPass, password, repass };
      axios
        .put(`http://localhost:9999/users/changePassword/${id}`, newPass, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then(() => {
          alert("Đổi mật khẩu thành công!");
          window.location.reload();
        })
        .catch(() => {
          alert("Mật khẩu hiện tại không đúng!");
        });
    }
  };

  return (
    <div style={{ overflowY: "hidden" }}>
      <NavigationBar primaryButtonLink="#footer" id={id} />
      <div className="container py-5 mb-3" style={{ marginTop: "50px" }}>
        <div className="row justify-content-center g-4">
          <div className="col-lg-8">
            <div className="card shadow rounded">
              <div className="card-header bg-primary text-white">
                <h4 className="mb-0">
                  <i className="fas fa-key me-2"></i>Đổi mật khẩu
                </h4>
              </div>
              <div className="card-body">
                <form onSubmit={handleSubmit}>
                  {/* Current Password */}
                  <div className="mb-3">
                    <label htmlFor="currentPassword" className="form-label">
                      Mật khẩu hiện tại
                    </label>
                    <div className="input-group">
                      <span className="input-group-text">
                        <i className="fas fa-lock"></i>
                      </span>
                      <input
                        type={showCurPass ? "text" : "password"}
                        id="currentPassword"
                        name="currentPassword"
                        className={`form-control ${
                          errors.currentPassword ? "is-invalid" : ""
                        }`}
                        value={curPass}
                        onChange={(e) => setCurPass(e.target.value)}
                      />
                      <span
                        className="input-group-text"
                        style={{ cursor: "pointer" }}
                        onClick={() => setShowCurPass(!showCurPass)}
                      >
                        <i className={`fas ${showCurPass ? "fa-eye-slash" : "fa-eye"}`}></i>
                      </span>
                      {errors.currentPassword && (
                        <div className="invalid-feedback">{errors.currentPassword}</div>
                      )}
                    </div>
                  </div>

                  {/* New Password */}
                  <div className="mb-3">
                    <label htmlFor="newPassword" className="form-label">
                      Mật khẩu mới
                    </label>
                    <div className="input-group">
                      <span className="input-group-text">
                        <i className="fas fa-key"></i>
                      </span>
                      <input
                        type={showPassword ? "text" : "password"}
                        id="newPassword"
                        name="newPassword"
                        className={`form-control ${
                          errors.newPassword ? "is-invalid" : ""
                        }`}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                      <span
                        className="input-group-text"
                        style={{ cursor: "pointer" }}
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        <i className={`fas ${showPassword ? "fa-eye-slash" : "fa-eye"}`}></i>
                      </span>
                      {errors.newPassword && (
                        <div className="invalid-feedback">{errors.newPassword}</div>
                      )}
                    </div>
                    <small className="text-muted">
                      Mật khẩu phải có ít nhất 6 ký tự
                    </small>
                  </div>

                  {/* Confirm Password */}
                  <div className="mb-4">
                    <label htmlFor="confirmPassword" className="form-label">
                      Xác nhận mật khẩu mới
                    </label>
                    <div className="input-group">
                      <span className="input-group-text">
                        <i className="fas fa-key"></i>
                      </span>
                      <input
                        type={showRepass ? "text" : "password"}
                        id="confirmPassword"
                        name="confirmPassword"
                        className={`form-control ${
                          errors.confirmPassword ? "is-invalid" : ""
                        }`}
                        value={repass}
                        onChange={(e) => setRepass(e.target.value)}
                      />
                      <span
                        className="input-group-text"
                        style={{ cursor: "pointer" }}
                        onClick={() => setShowRepass(!showRepass)}
                      >
                        <i className={`fas ${showRepass ? "fa-eye-slash" : "fa-eye"}`}></i>
                      </span>
                      {errors.confirmPassword && (
                        <div className="invalid-feedback">{errors.confirmPassword}</div>
                      )}
                    </div>
                  </div>

                  <div className="d-flex justify-content-between">
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => navigate(`/profile/${id}`)}
                    >
                      <i className="fas fa-arrow-left me-1"></i> Quay lại
                    </button>

                    <button type="submit" className="btn btn-primary">
                      <i className="fas fa-save me-1"></i> Đổi mật khẩu
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* Sidebar tips */}
          <div className="col-lg-4">
            <div className="card shadow rounded h-100">
              <div className="card-body">
                <h5 className="card-title text-primary mb-3">
                  <i className="fas fa-lightbulb me-2 text-warning"></i>
                  Mẹo tạo mật khẩu mạnh
                </h5>
                <ul className="list-unstyled">
                  <li className="mb-2">
                    <i className="fas fa-check-circle text-success me-2"></i>
                    Sử dụng ít nhất 8 ký tự
                  </li>
                  <li className="mb-2">
                    <i className="fas fa-check-circle text-success me-2"></i>
                    Kết hợp chữ hoa và thường
                  </li>
                  <li className="mb-2">
                    <i className="fas fa-check-circle text-success me-2"></i>
                    Có số và ký tự đặc biệt
                  </li>
                  <li className="mb-2">
                    <i className="fas fa-check-circle text-success me-2"></i>
                    Tránh dùng thông tin cá nhân
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default ChangePassword;
