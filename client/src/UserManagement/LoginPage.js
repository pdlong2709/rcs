import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { useAuth } from "../contexts/AuthProvider";

const LoginPage = () => {
  const [users, setUsers] = useState([]);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const userAuth = useAuth();

  useEffect(() => {
    if (localStorage.getItem("token")) {
    }
  }, [navigate]);

  useEffect(() => {
    const savedUsername = localStorage.getItem("rememberedUsername");
    const savedPassword = localStorage.getItem("rememberedPassword");
    if (savedUsername && savedPassword) {
      setUsername(savedUsername);
      setPassword(savedPassword);
      setRememberMe(true);
    }

    axios
      .get("http://localhost:9999/users")
      .then((res) => setUsers(res.data.data))
      .catch((err) => console.log(err));
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await axios.post("http://localhost:9999/users/login", {
        username,
        password,
      });

      if (rememberMe) {
        localStorage.setItem("rememberedUsername", username);
        localStorage.setItem("rememberedPassword", password);
      } else {
        localStorage.removeItem("rememberedUsername");
        localStorage.removeItem("rememberedPassword");
      }

        const { token, data: user } = res.data;
        localStorage.setItem("token", token);
        localStorage.setItem("username", username);
        localStorage.setItem("user", JSON.stringify(user));

        userAuth.login(user, token)

        if (user.role === "customer") {
          navigate(`/homeCustomer/${user._id}`);
        } else if (user.role === "owner") {
          navigate(`/homeCarOwner/${user._id}`);
        } else if(user.role === "admin"){
          navigate(`/homeAdmin/${user._id}`)
        }
    } catch (error) {
      console.error("Lỗi đăng nhập:", error);
      setError("Username hoặc Password không đúng");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {loading && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
          style={{ backgroundColor: "rgba(255,255,255,0.7)", zIndex: 1050 }}
        >
          <div className="spinner-border text-primary" role="status" />
        </div>
      )}

      <div
        className="d-flex align-items-center justify-content-center"
        style={{
          backgroundImage:
            "url('https://haycafe.vn/wp-content/uploads/2021/12/Hinh-nen-Lamborghini-nghe-thuat.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          minHeight: "100vh",
          width: "100%",
        }}
      >
        <div
          className="card p-4 shadow"
          style={{
            maxWidth: "400px",
            width: "100%",
            backgroundColor: "rgba(255, 255, 255, 0.9)",
            borderRadius: "10px",
          }}
        >
          <div className="text-center">
            <i className="fas fa-user-circle fa-3x text-primary mb-2"></i>
            <h3 className="fw-bold">Rental Car System</h3>
            <p className="text-muted">Đăng nhập vào tài khoản của bạn</p>
          </div>
          {error && <div className="alert alert-danger">{error}</div>}
          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label htmlFor="username" className="form-label">
                <i className="fas fa-user me-2 text-primary"></i>Tên đăng nhập
              </label>
              <input
                type="text"
                className="form-control"
                id="username"
                placeholder="Nhập tên đăng nhập của bạn"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            <div className="mb-3">
              <label htmlFor="password" className="form-label">
                <i className="fas fa-lock me-2 text-primary"></i>Mật khẩu
              </label>
              <input
                type="password"
                className="form-control"
                id="password"
                placeholder="Nhập mật khẩu của bạn"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div className="form-check">
                <input
                  type="checkbox"
                  className="form-check-input"
                  id="remember"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <label className="form-check-label" htmlFor="remember">
                  Nhớ tài khoản
                </label>
              </div>
              <a
                href="/forgot-password"
                className="text-decoration-none text-primary small"
              >
                Quên mật khẩu
              </a>
            </div>
            <button
              type="submit"
              className="btn btn-primary w-100"
              disabled={loading}
            >
              <i className="fas fa-sign-in-alt me-2"></i>
              {loading ? "Logging in..." : "Login"}
            </button>
            <div className="text-center mt-3">
              <span className="text-muted">Bạn chưa có tài khoản?</span>
              <a href="/register" className="ms-1 text-primary">
                Đăng ký
              </a>
              <div className="mt-3">
                <a href='/homeCustomer'>Quay lại trang chủ</a>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
