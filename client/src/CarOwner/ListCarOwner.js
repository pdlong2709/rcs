import React, { useEffect, useState } from "react";
import { useParams } from 'react-router-dom';
import axios from "axios";
import VehicleCard from "../Component/VehicleCard";
import NavigationBar from "../Component/NavigationBar";
import Pagination from "../Vehicle/Pagination";

function ListCarOwner() {
    const { id } = useParams();
    const [cars, setCars] = useState([]);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(8);
    useEffect(() => {
        fetchCar();
    }, [page, limit]);

    const fetchCar = async () => {
        const params = new URLSearchParams();
        params.append("page", page);
        params.append("limit", limit);
        try {
            const res = await axios.get(`http://localhost:9999/cars/owner/${id}?${params.toString()}`);
           // const res = await axios.get(`http://localhost:9999/cars/owner/${id}`);
            console.log("✅ Response full:", res);
            console.log("✅ Response data:", res.data);

            setCars(res.data?.data || []);
            setTotal(res.data?.total || 0);
            setLimit(res.data?.limit || 8);
            console.log(res.data?.data);
        } catch (err) {
            console.error("Lỗi khi gọi API:", err);
            setCars([]); // fallback để tránh undefined
        }
    };
    const totalPages = Math.ceil(total / limit);

    const handlePageChange = (newPage) => {
        if (newPage >= 1 && newPage <= totalPages) {
            setPage(newPage);
        }
    };
    return (
        <div>
            <NavigationBar primaryButtonLink="#footer" id={id} />

            <div className='container pt-5 mt-5'>
                <div className="container">
                    {Array.isArray(cars) && cars.length > 0 ? (
                        <div className="row g-4">
                            {cars.filter(Boolean).map((c, index) => (
                                <div className="col-md-6 col-lg-3" key={index}>
                                    <VehicleCard
                                        id={id}
                                        carId={c._id}
                                        image={c.image?.url}
                                        title={c.name}
                                        address={c.address}
                                        price={c.basePrice}
                                        seat={c.seats}
                                        transmission={c.transmission}
                                        fuel={c.fuel}
                                        discountPercent={10}
                                    />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p>Không có xe nào</p>
                    )}
                </div>
            </div>

            <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={handlePageChange}
            />
        </div>
    );
}

export default ListCarOwner;
