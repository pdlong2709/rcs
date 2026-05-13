import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import NavigationBar from '../Component/NavigationBar';
import {
    Chart,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import { Line, Pie } from 'react-chartjs-2';
import axios from 'axios';
import { BASE_API_URL } from '../utils/environment';
import { ReturnCode } from '../utils/EnumCode';

Chart.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
);

function HomeOwner() {
    const [basicStatistic, setBasicStatistic] = useState({ listCars: 0, numberBookings: 0, revenue: "0", rating: "0" });
    const [lineCharDataset, setLineChartDataset] = useState([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    const [pieCharDataset, setPieChartDataset] = useState([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    const [bookingTable, setBookingTable] = useState([]);
    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchBasicStatistic = async () => {
            try {
                const response = await axios.get(`${BASE_API_URL}/owners/getBasicStatistic/${id}`);
                if (response.data.returnCode === ReturnCode.SUCCESS) {
                    setBasicStatistic(response.data.data);
                }
            } catch (error) {

            }
        }

        const fetchLineChartDataset = async () => {
            try {
                const response = await axios.get(`${BASE_API_URL}/owners/getAllRevenue/${id}`);
                if (response.data.returnCode === ReturnCode.SUCCESS) {
                    const responseData = response.data.data;
                    const updateDataset = [...lineCharDataset];

                    responseData.map(resData => {
                        updateDataset[resData._id - 1] = resData.revenue;
                    })
                    setLineChartDataset(updateDataset);
                }
            } catch (error) {

            }
        }

        const fetchPieChartDataset = async () => {
            try {
                const response = await axios.get(`${BASE_API_URL}/owners/getAllBookingByMonthInYear/${id}`);
                if (response.data.returnCode === ReturnCode.SUCCESS) {
                    const responseData = response.data.data;
                    const updateDataset = [...pieCharDataset];

                    responseData.map(resData => {
                        updateDataset[resData._id - 1] = resData.rental;
                    })
                    setPieChartDataset(updateDataset);
                }
            } catch (error) {

            }
        }

        const fetchBookingTable = async () => {
            try {
                const response = await axios.get(`${BASE_API_URL}/owners/getTopBooking/${id}`);
                if (response.data.returnCode == ReturnCode.SUCCESS) {
                    setBookingTable(response.data.data);
                }
            } catch (error) {

            }
        }

        fetchBasicStatistic();
        fetchLineChartDataset();
        fetchPieChartDataset();
        fetchBookingTable();
    }, [])

    const lineChartData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        // datasets is an array of objects where each object represents a set of data to display corresponding to the labels above. for brevity, we'll keep it at one object
        datasets: [
            {
                label: 'Doanh thu',
                data: lineCharDataset,
                // you can set indiviual colors for each bar
                backgroundColor: 'rgba(23, 78, 231, 0.6)',
                borderColor: 'rgba(23, 78, 231, 0.6)',
                pointStyle: 'circle',
                pointRadius: 3,
                pointHoverRadius: 5
            }
        ]
    }

    const pieChartData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [
            {
                label: "Lượt thuê",
                data: pieCharDataset,
                backgroundColor: [
                    'rgba(255, 99, 132, 0.7)',    // Jan - đỏ hồng
                    'rgba(54, 162, 235, 0.7)',    // Feb - xanh dương
                    'rgba(255, 206, 86, 0.7)',    // Mar - vàng
                    'rgba(75, 192, 192, 0.7)',    // Apr - xanh ngọc
                    'rgba(153, 102, 255, 0.7)',   // May - tím
                    'rgba(255, 159, 64, 0.7)',    // Jun - cam nhạt
                    'rgba(255, 99, 71, 0.7)',     // Jul - đỏ cam
                    'rgba(60, 179, 113, 0.7)',    // Aug - xanh lá cây
                    'rgba(100, 149, 237, 0.7)',   // Sep - xanh cornflower
                    'rgba(255, 215, 0, 0.7)',     // Oct - vàng sáng
                    'rgba(199, 21, 133, 0.7)',    // Nov - hồng đậm
                    'rgba(70, 130, 180, 0.7)'     // Dec - steel blue
                ]
            }
        ]
    }

    return (
        <div>
            {id ? (
                <NavigationBar primaryButtonLink="#footer" id={id} />
            ) : (
                <NavigationBar primaryButtonLink="#footer" />
            )}

            {/* basic statistic */}
            <div className='container pt-5 mt-5'>
                <div className="container py-5">
                    <div className="row row-cols-1 row-cols-md-4 g-4">
                        <div className="col">
                            <div className="card h-100 text-center shadow hover-shadow-sm transition"
                                style={{ cursor: 'pointer', transition: 'transform 0.2s' }}
                                onClick={() => navigate(`/owner/bookings/${id}`)}
                                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
                                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                            >
                                <div className="card-body bg-primary-subtle">
                                    <div className="display-4 text-primary mb-2">
                                        <i className="fa fa-calendar-check"></i>
                                    </div>
                                    <h2 className="card-title mb-3">{basicStatistic.numberBookings}</h2>
                                    <p className="card-text text-muted">Lượt thuê</p>
                                </div>
                            </div>
                        </div>

                        <div className="col">
                            <div className="card h-100 text-center shadow">
                                <div className="card-body bg-primary-subtle">
                                    <div className="display-4 text-success mb-2">
                                        <i className="fa fa-money-bill"></i>
                                    </div>
                                    <h2 className="card-title mb-3">{basicStatistic.revenue} VNĐ</h2>
                                    <p className="card-text text-muted">Doanh thu</p>
                                </div>
                            </div>
                        </div>

                        <div className="col">
                            <div className="card h-100 text-center shadow">
                                <div className="card-body bg-primary-subtle">
                                    <div className="display-4 text-warning mb-2">
                                        <i className="fa fa-star"></i>
                                    </div>
                                    <h2 className="card-title mb-3">{basicStatistic.rating}</h2>
                                    <p className="card-text text-muted">Đánh giá</p>
                                </div>
                            </div>
                        </div>

                        <div className="col">
                            <div className="card h-100 text-center shadow hover-shadow-sm transition"
                                style={{ cursor: 'pointer', transition: 'transform 0.2s' }}
                                onClick={() => navigate(`/owner/car/${id}`)}
                                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
                                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                            >
                                <div className="card-body bg-primary-subtle">
                                    <div className="display-4 text-danger mb-2">
                                        <i className="fa fa-car-side"></i>
                                    </div>
                                    <h2 className="card-title mb-3">{basicStatistic.listCars}</h2>
                                    <p className="card-text text-muted">Xe hoạt động</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* chart */}
            <div className='container'>
                <div className='row'>
                    <div className='col col-md-8'>
                        <div className="chart-container">
                            <h2 style={{ textAlign: "center" }}>Biều đồ doanh thu theo tháng</h2>
                            <Line
                                data={lineChartData}
                                options={{
                                    plugins: {
                                        interaction: {
                                            intersect: false,
                                            mode: 'index',
                                        },
                                        title: {
                                            display: true,
                                            text: "Biều đồ doanh thu theo tháng"
                                        },
                                        legend: {
                                            display: false
                                        },
                                    },
                                    scales: {
                                        // đặt giá trị mặc nhỏ nhất là 0
                                        y: {
                                            min: 0,
                                            // chuyển đổi giá trị thành tiền tệ vn
                                            ticks: {
                                                callback: value => value.toLocaleString('vi-VN') + ' VNĐ'
                                            }
                                        }
                                    }
                                }}
                            />
                        </div>
                    </div>
                    <div className='col col-md-4'>
                        <div className="chart-container">
                            <h2 style={{ textAlign: "center" }}>Biểu đồ số lượt thuê xe theo tháng</h2>
                            <Pie
                                data={pieChartData}
                                options={{
                                    plugins: {
                                        title: {
                                            display: true,
                                            // text: "Users Gained between 2016-2020"
                                        }
                                    }
                                }}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* cân nhắc sử dụng lazy loading cho phần thông tin dưới đây */}
            {/* cân nhắc sử dụng filter cho 1 bảng duy nhất, là trang chủ/trang thống kê có thể không cần */}
            <br></br>
            <div className='container'>
                <h2>Bảng thông tin</h2>
                <table className='table table-bordered '>
                    <thead className='table-dark'>
                        <tr>
                            <th scope="col" className='col-1'>#</th>
                            <th>Xe</th>
                            <th>Người thuê</th>
                            <th>Ngày thuê</th>
                            <th>Ngày trả</th>
                            <th>Trạng thái</th>
                        </tr>
                    </thead>
                    <tbody>
                        {bookingTable.map((booking, index) => (
                            <tr>
                                <td>{index + 1}</td>
                                <td>{booking.car}</td>
                                <td>{booking.driver}</td>
                                <td>{booking.startDate}</td>
                                <td>{booking.endDate}</td>
                                <td>{booking.status}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default HomeOwner