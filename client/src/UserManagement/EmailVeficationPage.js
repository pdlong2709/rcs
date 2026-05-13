import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom';
import { BASE_API_URL } from '../utils/environment';
import { ReturnCode } from '../utils/EnumCode';

function EmailVeficationPage() {
    const [status, setStatus] = useState('pending');
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);

    const token = queryParams.get('token') || '';
    const id = queryParams.get('id') || '';

    useEffect(() => {
        const requestVerify = async () => {
            try {
                const response = await axios.get(`${BASE_API_URL}/users/verify-account?token=${token}&id=${id}`);
                setTimeout(() => {
                    if (response && response.data.returnCode === ReturnCode.SUCCESS) {
                        setStatus('success');
                    } else {
                        setStatus('error');
                    }
                }, 3000);
            } catch (error) {
                setTimeout(() => {
                    setStatus('error');
                }, 3000);
            }
        }
        requestVerify();
    }, [])

    return (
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
                        maxWidth: "500px",
                        width: "100%",
                        backgroundColor: "rgba(255, 255, 255, 0.95)",
                        borderRadius: "10px",
                    }}
                >
                    <div>
                        <h2 className="fw-bold text-uppercase text-primary"><span><i className="fa fa-car"></i></span> Rental Car System</h2>
                        <h3 className="fw-bold text-primary">Confirm Your Email</h3>
                    </div>
                    {status === 'pending' && (
                        <div className="text-center">
                            <p className="text-muted h4">Verifying your email...</p>
                            <div className="spinner-border text-primary" role="status" />
                        </div>
                    )}
                    {status === 'success' && (
                        <div className="alert alert-primary">
                            <p className="text-muted h6">Your email has been verified.</p>
                            <p className="text-muted h6">Thank you for registering! You can now log in and use all features of our platform.</p>
                            <p className="text-muted h6">If you need further assistance, please contact our support team.</p>
                        </div>
                    )}
                    {status === 'error' && (
                        <div className="text-center">
                            <div className="alert alert-danger">There was an error confirming your email. Please try again or sign in to resend the verification email.</div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default EmailVeficationPage