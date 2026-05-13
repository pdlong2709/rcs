import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "@fortawesome/fontawesome-free/css/all.min.css";
import NavigationBar from "../Component/NavigationBar";
import { useNavigate, useParams } from "react-router-dom";
import Footer from "../Component/Footer";
import axios from "axios";

function Profile() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [national, setNational] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [wallet, setWallet] = useState();
  const [role, setRole] = useState("");
  const [drivingLicense, setDrivingLicense] = useState("");
  const [username, setUsername] = useState("");
  const [avatar, setAvatar] = useState("");
  const token = localStorage.getItem("token");
  const [avatarPreview, setAvatarPreview] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      axios
        .get(`http://localhost:9999/users/getUserById/${id}`)
        .then((res) => {
          const data = res.data.data;
          setUser(data);
          setName(data.name || "");
          setDob(data.dateOfBirth || "");
          setNational(data.national || "");
          setPhoneNumber(data.phoneNumber || "");
          setEmail(data.email || "");
          setAddress(data.address || "");
          setWallet(data.wallet);
          setRole(data.role);
          setDrivingLicense(data.drivingLicense || "");
          setUsername(data.username || "");
          setAvatar(data.avatar || "");
        })
        .catch((err) => {
          console.log(err);
          setUser(null);
        });
    }
  }, [id]);

  function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", name);
    formData.append("dateOfBirth", dob);
    formData.append("national", national);
    formData.append("phoneNumber", phoneNumber);
    formData.append("email", email);
    formData.append("address", address);
    formData.append("drivingLicense", drivingLicense);
    formData.append("username", username);

    if (avatar instanceof File) {
      formData.append("avatar", avatar);
    }

    axios
      .put(`http://localhost:9999/users/edit/${id}`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then(() => {
        alert("Edit Successfully!");
        console.log("Avatar: " + avatar);
        window.location.reload();
      })
      .catch((err) => console.log(err));
    console.log("Data to update:", formData);
  }

  if (!user) {
    return (
      <div className="text-center mt-5">Đang tải thông tin người dùng...</div>
    );
  }

  return (
    <div
      style={{ overflowX: "hidden", backgroundColor: "#f8f9fa" }}
      className="mt-5"
    >
      <NavigationBar primaryButtonLink="#footer" id={id} />

      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="card shadow-sm border-0">
              <div className="card-header bg-white border-0 pt-4 m-auto">
                <h2 className="h4 mb-0 text-primary">
                  <i className="fas fa-user-edit me-2"></i>Thông tin cá nhân
                </h2>
                <p className="text-muted mb-0">
                  Quản lý thông tin cá nhân của bạn
                </p>
              </div>

              <div className="card-body p-4">
                <div className="row align-items-start">
                  <div className="col-md-4 text-center mb-4 mb-md-0">
                    <div className="position-relative d-inline-block">
                      <img
                        src={avatar instanceof File ? avatarPreview : avatar}
                        alt="Avatar"
                        className="img-fluid rounded-circle shadow-sm border border-3 border-light"
                        style={{
                          width: "180px",
                          height: "180px",
                          objectFit: "cover",
                        }}
                      />
                      <input
                        type="file"
                        accept="image/*"
                        id="avatarUpload"
                        onChange={(e) => {
                          const file = e.target.files[0];
                          if (file) {
                            setAvatar(file); 
                            const previewUrl = URL.createObjectURL(file);
                            setAvatarPreview(previewUrl); 
                          }
                        }}
                        style={{ display: "none" }}
                      />
                      <label
                        htmlFor="avatarUpload"
                        className="btn btn-sm btn-primary position-absolute bottom-0 end-0 rounded-circle d-flex align-items-center justify-content-center"
                        style={{
                          width: "40px",
                          height: "40px",
                          cursor: "pointer",
                        }}
                        title="Đổi ảnh đại diện"
                      >
                        <i className="fas fa-camera"></i>
                      </label>
                    </div>
                  </div>

                  <div className="col-md-8">
                    <form onSubmit={handleSubmit}>
                      <div className="row g-3">
                        <div className="col-md-6">
                          <label className="form-label fw-bold">Họ tên</label>
                          <div className="input-group">
                            <span className="input-group-text bg-light">
                              <i className="fas fa-user text-primary"></i>
                            </span>
                            <input
                              type="text"
                              className="form-control"
                              placeholder="Nhập họ tên"
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                            />
                          </div>
                        </div>

                        <div className="col-md-6">
                          <label className="form-label fw-bold">
                            Ngày sinh
                          </label>
                          <div className="input-group">
                            <span className="input-group-text bg-light">
                              <i className="fas fa-calendar-alt text-primary"></i>
                            </span>
                            <input
                              type="date"
                              className="form-control"
                              value={dob}
                              onChange={(e) => setDob(e.target.value)}
                            />
                          </div>
                        </div>

                        <div className="col-md-6">
                          <label className="form-label fw-bold">
                            Quốc tịch
                          </label>
                          <div className="input-group">
                            <span className="input-group-text bg-light">
                              <i className="fas fa-globe text-primary"></i>
                            </span>
                            <input
                              type="text"
                              className="form-control"
                              placeholder="Nhập quốc tịch"
                              value={national}
                              onChange={(e) => setNational(e.target.value)}
                            />
                          </div>
                        </div>

                        <div className="col-md-6">
                          <label className="form-label fw-bold">
                            Điện thoại
                          </label>
                          <div className="input-group">
                            <span className="input-group-text bg-light">
                              <i className="fas fa-phone text-primary"></i>
                            </span>
                            <input
                              type="text"
                              className="form-control"
                              placeholder="Nhập số điện thoại"
                              value={phoneNumber}
                              onChange={(e) => setPhoneNumber(e.target.value)}
                            />
                          </div>
                        </div>

                        <div className="col-md-6">
                          <label className="form-label fw-bold">Email</label>
                          <div className="input-group">
                            <span className="input-group-text bg-light">
                              <i className="fas fa-envelope text-primary"></i>
                            </span>
                            <input
                              type="email"
                              className="form-control"
                              placeholder="Nhập email"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                            />
                          </div>
                        </div>

                        <div className="col-md-6">
                          <label className="form-label fw-bold">Địa chỉ</label>
                          <div className="input-group">
                            <span className="input-group-text bg-light">
                              <i className="fas fa-map-marker-alt text-primary"></i>
                            </span>
                            <input
                              type="text"
                              className="form-control"
                              placeholder="Nhập địa chỉ"
                              value={address}
                              onChange={(e) => setAddress(e.target.value)}
                            />
                          </div>
                        </div>

                        <div className="col-md-6">
                          <label className="form-label fw-bold">
                            Giấy phép lái xe
                          </label>
                          <div className="input-group">
                            <span className="input-group-text bg-light">
                              <i className="fas fa-id-card text-primary"></i>
                            </span>
                            <input
                              type="text"
                              className="form-control"
                              placeholder="Nhập số GPLX"
                              value={drivingLicense}
                              onChange={(e) =>
                                setDrivingLicense(e.target.value)
                              }
                            />
                          </div>
                        </div>

                        <div className="col-md-6">
                          <label className="form-label fw-bold">
                            Tên đăng nhập
                          </label>
                          <div className="input-group">
                            <span className="input-group-text bg-light">
                              <i className="fas fa-at text-primary"></i>
                            </span>
                            <input
                              type="text"
                              className="form-control bg-light"
                              value={username}
                              onChange={(e) => setUsername(e.target.value)}
                              readOnly
                            />
                          </div>
                        </div>
                      </div>

                      <div className="row">
                        <div className="col-md-6">
                          <label className="form-label fw-bold">Ví tiền</label>
                          <div className="input-group">
                            <span className="input-group-text bg-light">
                              <i className="fas fa-map-marker-alt text-primary"></i>
                            </span>
                            <input
                              type="text"
                              className="form-control"
                              value={wallet}
                              onChange={(e) => setAddress(e.target.value)}
                              disabled
                            />
                          </div>
                        </div>

                        <div className="col-md-6">
                          <label className="form-label fw-bold">Vai trò</label>
                          <div className="input-group">
                            <span className="input-group-text bg-light">
                              <i className="fas fa-map-marker-alt text-primary"></i>
                            </span>
                            <input
                              type="text"
                              className="form-control"
                              value={role}
                              onChange={(e) => setAddress(e.target.value)}
                              disabled
                            />
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-top">
                        <button
                          type="submit"
                          className="btn btn-primary px-4 py-2"
                        >
                          <i className="fas fa-save me-2"></i>Lưu thay đổi
                        </button>
                        <button
                          type="button"
                          className="btn btn-outline-secondary ms-2 px-4 py-2"
                          onClick={() => navigate(-1)}
                        >
                          <i className="fas fa-times me-2"></i>Hủy bỏ
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section id="footer">
        <Footer />
      </section>
    </div>
  );
}

export default Profile;
