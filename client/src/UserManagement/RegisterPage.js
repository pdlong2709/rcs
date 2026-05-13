import React, { useState } from 'react';
import axios from 'axios';
import { ReturnCode, UserRole } from '../utils/EnumCode';
import { BASE_API_URL } from '../utils/environment';
import emailjs from '@emailjs/browser';
import { useNavigate } from 'react-router-dom';

function RegisterPage() {
    const [userName, setUserName] = useState('');
    const [password, setPassword] = useState('');
    const [email, setEmail] = useState('');
    const [userRole, setUserRole] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [registerSuccess, setRegisterSuccess] = useState(false);

    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();

        const data = {
            username: userName,
            password: password,
            email: email,
            role: userRole
        }

        const templateParams = {
            user_email: email,
            user_name: userName || "Người dùng",
            message: "",
        };

        axios.post(`${BASE_API_URL}/users/registerAcount`, data)
            .then(response => {
                // display create account success and need confirm email
                setRegisterSuccess(true);
            })
            .catch(error => {
                setError(error.response.data.message)
            });
    }

    return (
        <div>
            {(!registerSuccess) ? (
                <div>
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
                                <p className="text-muted">Register your account</p>
                            </div>
                            {error && <div className="alert alert-danger">{error}</div>}
                            <form onSubmit={(e) => handleRegister(e)}>
                                <div className="mb-3">
                                    <label htmlFor="username" className="form-label">
                                        <i className="fas fa-user me-2 text-primary"></i>Username
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="username"
                                        placeholder="Enter your username"
                                        value={userName}
                                        onChange={(e) => setUserName(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="email" className="form-label">
                                        <i className="fas fa-envelope me-2 text-primary"></i>Email
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="email"
                                        placeholder="Enter your email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="password" className="form-label">
                                        <i className="fas fa-lock me-2 text-primary"></i>Password
                                    </label>
                                    <div className='input-group'>
                                        <input
                                            type={showPassword ? 'input' : 'password'}
                                            className="form-control"
                                            id="password"
                                            placeholder="Enter your password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                        />
                                        <span className="input-group-text" id="basic-addon1" onClick={() => (setShowPassword(!showPassword))}>
                                            <i className={'fa text-primary ' + (showPassword ? 'fa-eye-slash' : 'fa-eye')} style={{ cursor: 'pointer' }}></i>
                                        </span>
                                    </div>
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="role" className="form-label">
                                        <i className="fas fa-list-alt me-2 text-primary"></i>Select your account type
                                    </label>
                                    <select className="form-select" aria-label="Default select example" required onChange={(e) => setUserRole(e.target.value)}>
                                        <option value="" defaultValue>Select your account type</option>
                                        {Object.entries(UserRole).filter(([key, value]) => (value !== 'admin')).map(([key, value]) => (
                                            <option key={value} value={value}>{value.charAt(0).toUpperCase() + value.slice(1)}</option>
                                        ))}
                                    </select>
                                </div>
                                <button
                                    type="submit"
                                    className="btn btn-primary w-100"
                                //   disabled={loading}
                                >
                                    <i className="fas fa-registered me-2"></i>
                                    {/* {loading ? "Logging in..." : "Login"} */}
                                    Register
                                </button>
                                <div className="text-center mt-3">
                                    <span className="text-muted">Back to <span><a href="/login" className="ms-1 text-primary">Login</a></span></span>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            ) : (
                <div>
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
                                maxWidth: "600px",
                                width: "100%",
                                backgroundColor: "rgba(255, 255, 255, 0.9)",
                                borderRadius: "10px",
                            }}
                        >
                            <div className="text-center">
                                <i className="fas fa-user-circle fa-3x text-primary mb-2"></i>
                                <h3 className="fw-bold">Rental Car System</h3>
                                <p className="text-muted">Thank you for creating an account with us!</p>
                            </div>
                            <div className='bg-primary p-3 rounded'>
                                <p className='text-white'>To complete your registration and activate your account, please check your email inbox for a verification message we've just sent you. Inside, you'll find a link to confirm your email address.</p>
                                <p className='text-white'>For your security, this verification link will expire after a limited time. If you don’t see the email in your inbox, please check your spam or junk folder.</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default RegisterPage