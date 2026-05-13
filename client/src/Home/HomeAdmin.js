import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import React from "react";
import AdminSidebar from "../AdminManagement/AdminSidebar";
import NavigationBar from "../Component/NavigationBar";
import Footer from "../Component/Footer";
function HomeAdmin() {
    const { id } = useParams();
    const [cars, setCars] = useState([]);
    const [feedbacks, setFeedbacks] = useState([]);

    useEffect(() => {
        axios
            .get("http://localhost:9999/cars")
            .then((res) => setCars(res.data.data))
            .catch((err) => console.log(err));

        axios
            .get("http://localhost:9999/feedbacks/threeLatest")
            .then((res) => setFeedbacks(res.data))
            .catch((err) => console.log(err));
    }, []);

    const chunkArray = (arr, size) => {
        return arr.reduce(
            (acc, _, i) => (i % size === 0 ? [...acc, arr.slice(i, i + size)] : acc),
            []
        );
    };

return (
    <>
        {/* Wrapper chính chứa sidebar và content */}
        <div className="d-flex" style={{ minHeight: "100vh" }}>
            {/* Sidebar */}
            <div
                style={{
                    width: "240px",
                    color: "#fff",
                    minHeight: "100vh",
                    position: "sticky",
                    top: 0,
                }}
            >
                <AdminSidebar />
            </div>

            {/* Nội dung chính */}
            <div className="flex-grow-1 d-flex flex-column">
                <NavigationBar primaryButtonLink="#footer" id={id} />

                <div
                    className="d-flex align-items-center justify-content-center"
                    style={{
                        height: "100%",
                        marginTop: "60px",
                        backgroundImage:
                            "url('https://auto365.vn/uploads/images/tin%20t%E1%BB%A9c/2024/T6/sieu-xe-dien-ferrari-dau-tien/sieu-xe-dien-ferrari-dau-tien-2.jpg')",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        position: "relative",
                        color: "#fff",
                    }}
                >
                    <div
                        style={{
                            backgroundColor: "rgba(0,0,0,0.5)",
                            padding: "20px 30px",
                            borderRadius: "8px",
                            textAlign: "center",
                        }}
                    >
                        <h2 className="mb-2">👋 Xin chào Admin!</h2>
                        <p className="mb-0">Chúc bạn một ngày làm việc hiệu quả 🚀</p>
                    </div>
                </div>
            </div>
        </div>
    </>
);

}
export default HomeAdmin