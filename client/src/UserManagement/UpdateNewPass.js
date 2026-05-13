import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const UpdateNewPass = () => {
    const [newPass, setNewPass] = useState("");
    const [confirmPass, setConfirmPass] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [userId, setUserId] = useState(null);

    const navigate = useNavigate();
    useEffect(() => {
        const storedId = localStorage.getItem("userId");
        if (storedId) {
            setUserId(storedId);
            console.log("User ID lấy từ localStorage:", storedId);
        } else {
            console.warn("Không tìm thấy userId trong localStorage");
        }
    }, []);

    const handleUpdateNewPass = async (e) => {
        e.preventDefault(); // Ngăn reload trang
        setError("");       // Reset lỗi cũ

        if (newPass.length < 6) {
            setError("Mật khẩu phải có ít nhất 6 ký tự");
            return;
        }

        if (newPass !== confirmPass) {
            setError("Mật khẩu mới không khớp!");
            return;
        }

        if (!userId) {
            setError("Không tìm thấy người dùng để cập nhật!");
            return;
        }

        try {
            setLoading(true);

            // Cập nhật mật khẩu mới
            await axios.put(`http://localhost:9999/users/updatepass/${userId}`, {
                newPass: newPass,
            });

            // Xoá userId sau khi dùng
            localStorage.removeItem("userId");

            alert("Cập nhật mật khẩu thành công!");
            navigate("/login"); // chuyển về trang đăng nhập
        } catch (err) {
            console.error("Lỗi khi cập nhật mật khẩu:", err);
            setError("Cập nhật thất bại, vui lòng thử lại!");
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
                        <p className="text-muted">Nhập mật khẩu mới</p>
                    </div>
                    {error && <div className="alert alert-danger">{error}</div>}
                    <form onSubmit={handleUpdateNewPass}>
                        <div className="mb-3">
                            <label htmlFor="newPass" className="form-label">
                                <i className="fas fa-user me-2 text-primary"></i>Mật khẩu mới
                            </label>
                            <input
                                type="password"
                                className="form-control"
                                id="newPass"
                                placeholder="Nhập mật khẩu mới"
                                value={newPass}
                                onChange={(e) => setNewPass(e.target.value)}
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="confirmPass" className="form-label">
                                <i className="fas fa-user me-2 text-primary"></i>Mật khẩu xác nhận
                            </label>
                            <input
                                type="password"
                                className="form-control"
                                id="confirmPass"
                                placeholder="Nhập mật khẩu xác nhận"
                                value={confirmPass}
                                onChange={(e) => setConfirmPass(e.target.value)}
                                required
                            />
                        </div>
                        <button
                            type="submit"
                            className="btn btn-primary w-100"
                            disabled={loading}
                        >
                            <i className="fas fa-sign-in-alt me-2"></i>
                            {loading ? "Loading..." : "Cập nhật mật khẩu"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default UpdateNewPass;