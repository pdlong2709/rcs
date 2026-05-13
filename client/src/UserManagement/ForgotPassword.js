import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import emailjs from "@emailjs/browser";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [users, setUsers] = useState([]);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`http://localhost:9999/users`)
      .then((res) => setUsers(res.data.data))
      .catch((err) => console.log(err));
  }, []);

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    const user = users.find((a) => a.email === email);

    function generateRandomCode() {
      return Math.floor(100000 + Math.random() * 900000).toString();
    }

    if (user) {
      try {
        const verificationCode = generateRandomCode();
        setCode(verificationCode);

        localStorage.setItem("resetEmail", email);
        localStorage.setItem("resetCode", verificationCode);
        localStorage.setItem("userId", user._id);

        const templateParams = {
          user_email: email,
          user_name: user.username || "User",
          verification_code: verificationCode,
        };

        await emailjs.send(
          "service_ga97zyo",
          "template_3o7yvvc",
          templateParams,
          "Oynh2qxzbY48bRisr"
        );
        console.log("Verify code to send: ", verificationCode);
        console.log("Type of verifyCode: ", typeof verificationCode);

        await axios.put(`http://localhost:9999/users/verify-code/${user._id}`, {
          verifyCode: String(verificationCode),
        });

        setSuccess("Email đã được gửi thành công");
        navigate("/verify-reset-code");
      } catch (error) {
        console.error("Error:", error);
        setError("Gử email thất bại. Vui lòng thử lại!");
      } finally {
        setLoading(false);
      }
    } else {
      setTimeout(() => {
        setError("Email is not registered!");
        setLoading(false);
      }, 1000);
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
            <p className="text-muted">Please fill in your email</p>
          </div>
          {error && <div className="alert alert-danger">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}
          <form onSubmit={handleForgotPassword}>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                <i className="fas fa-user me-2 text-primary"></i>Email
              </label>
              <input
                type="email"
                className="form-control"
                id="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <button
              type="submit"
              className="btn btn-primary w-100"
              disabled={loading}
            >
              <i className="fas fa-sign-in-alt me-2"></i>
              {loading ? "Loading..." : "Reset Password"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
