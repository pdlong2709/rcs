import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const VerificationCode = () => {
    const [code, setCode] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleVerifyCode = async (e) => {
        e.preventDefault();
        setLoading(true);
        
        const storedEmail = localStorage.getItem("resetEmail");
        const storedCode = localStorage.getItem("resetCode");
        const userId = localStorage.getItem("userId");

        if (!storedEmail || !storedCode || !userId) {
            setError("Session expired. Please try again.");
            setLoading(false);
            return;
        }

        try {
            const response = await axios.get(`http://localhost:9999/users/getUserById/${userId}`);
            const user = response.data.data;

            if (user.verifyCode === code) {
                navigate("/upadatenewpass");
            } else {
                setError("Invalid or expired verification code");
            }
        } catch (error) {
            console.error("Error:", error);
            setError("Verification failed. Please try again.");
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
                    backgroundImage: "url('https://haycafe.vn/wp-content/uploads/2021/12/Hinh-nen-Lamborghini-nghe-thuat.jpg')",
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
                        <i className="fas fa-key fa-3x text-primary mb-2"></i>
                        <h3 className="fw-bold">Rental Car System</h3>
                        <p className="text-muted">Enter verification code</p>
                    </div>
                    {error && <div className="alert alert-danger">{error}</div>}
                    <form onSubmit={handleVerifyCode}>
                        <div className="mb-3">
                            <label htmlFor="code" className="form-label">
                                <i className="fas fa-shield-alt me-2 text-primary"></i>Verification Code
                            </label>
                            <input
                                type="text"
                                className="form-control"
                                id="code"
                                placeholder="Enter verification code"
                                value={code}
                                onChange={(e) => setCode(e.target.value)}
                                required
                            />
                        </div>
                        <button
                            type="submit"
                            className="btn btn-primary w-100"
                            disabled={loading}
                        >
                            <i className="fas fa-check-circle me-2"></i>
                            {loading ? "Verifying..." : "Verify Code"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default VerificationCode;