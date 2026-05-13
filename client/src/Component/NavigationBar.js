import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../contexts/AuthProvider";

const NavigationBar = ({ primaryButtonLink, id }) => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const userAuth = useAuth();

  useEffect(() => {
    if (id) {
      axios
        .get(`http://localhost:9999/users/getUserById/${id}`)
        .then((res) => setUser(res.data.data))
        .catch((err) => {
          console.log(err);
          setUser(null);
        });
    }else if(userAuth.user) {
      console.log(userAuth.user)
      setUser(userAuth.user)
    }
    
  }, [id]);

  function handleLogout() {
    const confirm = window.confirm("Do you want to logout?");
    if (confirm) {
      localStorage.removeItem("user");
      localStorage.removeItem("token");
      localStorage.removeItem("username");
      setUser(null);
      userAuth.logout();
      navigate("/homeCustomer");
    }
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm fixed-top py-1">
      {!user ? (
        <div className="container">
          <a className="navbar-brand fw-bold fs-3" href="/">
            <i className="fas fa-car text-primary me-2"></i>
            <span className="text-primary">Rental</span>Car
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item px-1">
                <a className="nav-link active" href="/homeCustomer">
                  <i className="fas fa-home me-1"></i> Trang chủ
                </a>
              </li>
              <li className="nav-item px-1">
                <a className="nav-link" href="/vehicles">
                  <i className="fas fa-car-side me-1"></i> Ô tô
                </a>
              </li>
              <li className="nav-item px-1">
                <a className="nav-link" href="/about">
                  <i className="fas fa-info-circle me-1"></i> Về chúng tôi
                </a>
              </li>
              <li className="nav-item px-1">
                <a className="nav-link" href={primaryButtonLink}>
                  <i className="fas fa-phone-alt me-1"></i> Liên hệ
                </a>
              </li>
              <li className="nav-item px-1">
                <a className="nav-link" href="/login">
                  <i className="fas fa-sign-in-alt me-1"></i> Đăng nhập
                </a>
              </li>
            </ul>
          </div>
        </div>
      ) : user.role === "customer" ? (
        <div className="container">
          <a className="navbar-brand fw-bold fs-3" href="/homeCustomer">
            <i className="fas fa-car text-primary me-2"></i>
            <span className="text-primary">Rental</span>Car
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item px-1">
                <a className="nav-link active" href={`/homeCustomer/${id}`}>
                  <i className="fas fa-home me-1"></i> Trang chủ
                </a>
              </li>
              <li className="nav-item px-1">
                <a className="nav-link" href={`/bookings/${id}`}>
                  <i className="fas fa-calendar-alt me-1"></i> Đặt xe
                </a>
              </li>
              <li className="nav-item px-1">
                <a className="nav-link" href={`/vehicles/${id}`}>
                  <i className="fas fa-car-side me-1"></i> Ô tô
                </a>
              </li>
              <li className="nav-item px-1">
                <a className="nav-link" href={primaryButtonLink}>
                  <i className="fas fa-phone-alt me-1"></i> Contact
                </a>
              </li>
              <li className="nav-item dropdown px-1">
                <a
                  className="nav-link dropdown-toggle d-flex align-items-center"
                  href="/"
                  id="navbarDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <div className="position-relative">
                    {user.avatar ? (
                      <img
                        src={user.avatar}
                        className="rounded-circle me-2"
                        width="32"
                        height="32"
                        alt="User avatar"
                        style={{ objectFit: "cover" }}
                      />
                    ) : (
                      <div
                        className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-2"
                        style={{ width: "32px", height: "32px" }}
                      >
                        {user.name}
                      </div>
                    )}
                  </div>
                  <span className="d-none d-sm-inline">
                    {user.name || "User"}
                  </span>
                </a>
                <ul
                  className="dropdown-menu dropdown-menu-end"
                  aria-labelledby="navbarDropdown"
                >
                  <li>
                    <a className="dropdown-item" href={`/profile/${id}`}>
                      <i className="fas fa-user me-2"></i>Thông tin cá nhân
                    </a>
                  </li>
                  <li>
                    <a
                      className="dropdown-item"
                      href={`/change-password/${id}`}
                    >
                      <i className="fas fa-key me-2"></i>Đổi mật khẩu
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href={`/recharge/${id}`}>
                      <i className="fas fa-money-bill-wave me-2"></i>Nạp tiền
                    </a>
                  </li>
                  <li>
                    <hr className="dropdown-divider" />
                  </li>
                  <li>
                    <button className="dropdown-item" onClick={handleLogout}>
                      <i className="fas fa-sign-out-alt me-2"></i>Logout
                    </button>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
        // Bat dau tu day là vao roll admin

      ) : user.role === "admin" ? (
        <div className="container">
          <a className="navbar-brand fw-bold fs-3" href="/admin-dashboard">
            <i className="fas fa-car text-primary me-2"></i>
            <span className="text-primary">Admin</span>Panel
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item px-1">
                <a className="nav-link active" href={`/homeAdmin/${id}`}>
                  <i className="fas fa-home me-1"></i> Trang chủ
                </a>
              </li>
              <li className="nav-item px-1">
                <a className="nav-link" href="/admin-users">
                  <i className="fas fa-users me-1"></i> Users
                </a>
              </li>
              <li className="nav-item px-1">
                <a className="nav-link" href="/admin-vehicles">
                  <i className="fas fa-car-side me-1"></i> Vehicles
                </a>
              </li>
              <li className="nav-item px-1">
                <a className="nav-link" href="/admin-bookings">
                  <i className="fas fa-calendar-check me-1"></i> Bookings
                </a>
              </li>
              <li className="nav-item dropdown px-1">
                <a
                  className="nav-link dropdown-toggle d-flex align-items-center"
                  href="/"
                  id="navbarDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <div className="position-relative">
                    {user.avatar ? (
                      <img
                        src={user.avatar}
                        className="rounded-circle me-2"
                        width="32"
                        height="32"
                        alt="User avatar"
                        style={{ objectFit: "cover" }}
                      />
                    ) : (
                      <div
                        className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-2"
                        style={{ width: "32px", height: "32px" }}
                      >
                        {user.name}
                      </div>
                    )}
                  </div>
                  <span className="d-none d-sm-inline">{user.name || "Admin"}</span>
                </a>
                <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="navbarDropdown">
                  <li>
                    <a className="dropdown-item" href={`/profile/${id}`}>
                      <i className="fas fa-user me-2"></i>Profile
                    </a>
                  </li>
                  <li>
                    <hr className="dropdown-divider" />
                  </li>
                  <li>
                    <button className="dropdown-item" onClick={handleLogout}>
                      <i className="fas fa-sign-out-alt me-2"></i>Logout
                    </button>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>

      ): user.role == "owner" ? (
        <div className="container">
          <a className="navbar-brand fw-bold fs-3" href={`/homeCarOwner/${user._id}`}>
            <i className="fas fa-car text-primary me-2"></i>
            <span className="text-primary">Owner</span>Panel
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item px-1">
                <a className="nav-link active" href={`/homeCarOwner/${user._id}`}>
                  <i className="fas fa-home me-1"></i> Trang chủ
                </a>
              </li>
              <li className="nav-item px-1">
                <a className="nav-link" href={`/owner/car/${id}`}>
                  <i className="fas fa-car-side me-1"></i> Vehicles
                </a>
              </li>
              <li className="nav-item px-1">
                <a className="nav-link" href={`/owner/bookings/${id}`}>
                  <i className="fas fa-calendar-check me-1"></i> Bookings
                </a>
              </li>
              <li className="nav-item dropdown px-1">
                <a
                  className="nav-link dropdown-toggle d-flex align-items-center"
                  href="/"
                  id="navbarDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <div className="position-relative">
                    {user.avatar ? (
                      <img
                        src={user.avatar}
                        className="rounded-circle me-2"
                        width="32"
                        height="32"
                        alt="User avatar"
                        style={{ objectFit: "cover" }}
                      />
                    ) : (
                      <div
                        className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-2"
                        style={{ width: "32px", height: "32px" }}
                      >
                        {user.name}
                      </div>
                    )}
                  </div>
                  <span className="d-none d-sm-inline">{user.name || "Admin"}</span>
                </a>
                <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="navbarDropdown">
                  <li>
                    <a className="dropdown-item" href={`/profile/${id}`}>
                      <i className="fas fa-user me-2"></i>Profile
                    </a>
                  </li>
                  <li>
                    <hr className="dropdown-divider" />
                  </li>
                  <li>
                    <button className="dropdown-item" onClick={handleLogout}>
                      <i className="fas fa-sign-out-alt me-2"></i>Logout
                    </button>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      ) : null}
    </nav>
  );
};

export default NavigationBar;
