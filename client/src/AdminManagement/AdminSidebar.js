import React, { useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import axios from "axios";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";

const AdminSidebar = () => {
  const location = useLocation();
  const { id } = useParams();

  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ username: "", email: "", password: "" });

  const handleCreateAccount = async () => {
    if (!form.username || !form.email || !form.password) {
      alert("Vui lòng nhập đầy đủ thông tin");
      return;
    }

    try {
      const payload = {
        username: form.username,
        email: form.email,
        password: form.password,
        role: "admin",
      };

      await axios.post("http://localhost:9999/users/registerAdminAcount", payload); // Đổi URL nếu deploy
      alert("✅ Tạo tài khoản thành công!");
      setShowModal(false);
      setForm({ username: "", email: "", password: "" });
    } catch (err) {
      alert("❌ " + (err.response?.data?.message || "Đã xảy ra lỗi!"));
    }
  };

  const navItems = [
    { label: "Quản lý người dùng", icon: "fas fa-users", path: `/admin/users/${id}` },
    { label: "Đăng ký tài khoản", icon: "fas fa-calendar-check", action: () => setShowModal(true) },
    { label: "Hồ sơ", icon: "fas fa-user-cog", path: `/profile/${id}` },
  ];

  return (
    <>
      <div
        className="vh-100 text-white d-flex flex-column shadow"
        style={{
          width: "240px",
          position: "fixed",
          backgroundColor: "#2e3338",
          top: 0,
          left: 0,
          paddingTop: "90px",
        }}
      >
        <ul className="nav flex-column px-3">
          {navItems.map((item, index) => {
            const isActive = item.path && location.pathname.startsWith(item.path);
            return (
              <li className="nav-item mb-2" key={index}>
                {item.path ? (
                  <a
                    className={`nav-link d-flex align-items-center px-3 py-2 rounded ${
                      isActive ? "bg-primary text-white" : "text-white"
                    }`}
                    href={item.path}
                    style={{ transition: "all 0.3s" }}
                  >
                    <i className={`${item.icon} me-2`}></i>
                    {item.label}
                  </a>
                ) : (
                  <button
                    className="btn nav-link d-flex align-items-center px-3 py-2 rounded text-white"
                    onClick={item.action}
                    style={{ backgroundColor: "transparent", border: "none", textAlign: "left", width: "100%" }}
                  >
                    <i className={`${item.icon} me-2`}></i>
                    {item.label}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      {/* Modal tạo tài khoản admin */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Tạo tài khoản Admin mới</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Họ tên</Form.Label>
              <Form.Control
                type="text"
                placeholder="Nhập họ tên"
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                placeholder="Nhập email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Mật khẩu</Form.Label>
              <Form.Control
                type="password"
                placeholder="Nhập mật khẩu"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Hủy
          </Button>
          <Button variant="primary" onClick={handleCreateAccount}>
            Tạo tài khoản
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default AdminSidebar;
