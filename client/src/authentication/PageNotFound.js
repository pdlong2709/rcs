import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom';

const PageNotFound = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || '/';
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
                        maxWidth: "600px",
                        width: "100%",
                        backgroundColor: "rgba(255, 255, 255, 0.9)",
                        borderRadius: "10px",
                    }}
                >
                    <div className="text-center">
                        <i className="fas fa-user-circle fa-3x text-primary mb-2"></i>
                        <h3 className="fw-bold">Rental Car System</h3>
                    </div>
                    <div className=' p-3 rounded' style={{ backgroundColor: 'rgb(186, 186, 186, 1)' }}>
                        <p className=" h4 text-danger fw-bold text-center">Page Not Found!</p>
                        <p className='text-primary text-center'>The url page are not match</p>
                        <div className="d-flex justify-content-center">
                            <button type="button" class="btn btn-primary" onClick={() => navigate(-1)}>Go Back</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PageNotFound