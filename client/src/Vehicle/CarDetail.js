// import React, { useEffect, useState } from "react";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "bootstrap/dist/js/bootstrap.bundle.min.js";
// import axios from "axios";
// import { useParams } from "react-router-dom";
// import NavigationBar from "../Component/NavigationBar";
// import Footer from "../Component/Footer";
// import VehicleCard from "../Component/VehicleCard";

// function CarDetail() {
//   const { id, carId } = useParams();
//   const [car, setCar] = useState({});
//   const [activeImage, setActiveImage] = useState(0);
//   const [quantity, setQuantity] = useState(1);
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");
//   const [pickupLocation, setPickupLocation] = useState("");
//   const [similarCars, setSimilarCars] = useState([]);
//   const [feedbacks, setFeedbacks] = useState([]);
//   const [selectedAddress, setSelectedAddress] = useState("");
//   const [showModal, setShowModal] = useState(false);
//   const [searchInput, setSearchInput] = useState("");
//   const [searchResults, setSearchResults] = useState([]);
//   const [priceOption, setPriceOption] = useState("4h");
//   const [totalPrice, setTotalPrice] = useState(0);

//   useEffect(() => {
//     axios
//       .get(`http://localhost:9999/cars/${carId}`)
//       .then((res) => setCar(res.data.data))
//       .catch((err) => console.log(err));
//   }, [carId]);

//   useEffect(() => {
//     if (car && car._id) {
//       axios
//         .get(`http://localhost:9999/cars/getAllCarsByBrand?brand=${car.brand}`)
//         .then((res) => {
//           setSimilarCars(res.data.data);
//         })
//         .catch((err) => console.log(err));

//       axios
//         .get(`http://localhost:9999/feedbacks/car/${car._id}`)
//         .then((res) => setFeedbacks(res.data.data))
//         .catch((err) => console.log(err));
//     }
//   }, [car]);

//   // Calculate price based on rental duration
//   useEffect(() => {
//     if (startDate && endDate) {
//       const start = new Date(startDate);
//       const end = new Date(endDate);
//       const diffInHours = (end - start) / (1000 * 60 * 60);

//       if (diffInHours <= 4) {
//         setPriceOption("4h");
//       } else {
//         setPriceOption("24h");
//       }

//       calculateTotalPrice();
//     }
//   }, [startDate, endDate, quantity, priceOption]);

//   const calculateTotalPrice = () => {
//     if (!car.basePrice) return;

//     let basePrice = priceOption === "4h" ? car.basePrice : car.basePrice * 6;
//     let discount = basePrice * 0.1 * quantity;
//     let total = basePrice * quantity - discount;

//     setTotalPrice(total);
//   };

//   const thumbnails = [car.image, car.image, car.image, car.image];

//   const chunkArray = (arr, size) => {
//     return arr.reduce(
//       (acc, _, i) => (i % size === 0 ? [...acc, arr.slice(i, i + size)] : acc),
//       []
//     );
//   };

//   function handleRating() {
//     if (feedbacks.length === 0) return "0.0";
//     let s = 0;
//     for (let i = 0; i < feedbacks.length; i++) {
//       s += feedbacks[i].rating;
//     }
//     return (s / feedbacks.length).toFixed(1);
//   }

//   const handleSearch = async () => {
//     if (!searchInput) return;

//     try {
//       const response = await axios.get(
//         "https://nominatim.openstreetmap.org/search",
//         {
//           params: {
//             q: `${searchInput}, Việt Nam`,
//             format: "json",
//             addressdetails: 1,
//             limit: 5,
//           },
//         }
//       );

//       const results = response.data.map((place) => ({
//         fullAddress: place.display_name,
//         lat: place.lat,
//         lon: place.lon,
//       }));

//       setSearchResults(results);
//     } catch (error) {
//       console.error("Search failed:", error);
//     }
//   };

//   const getCurrentLocation = () => {
//     navigator.geolocation.getCurrentPosition(
//       async (pos) => {
//         const { latitude, longitude } = pos.coords;

//         try {
//           const response = await axios.get(
//             "https://nominatim.openstreetmap.org/reverse",
//             {
//               params: {
//                 lat: latitude,
//                 lon: longitude,
//                 format: "json",
//               },
//             }
//           );

//           setSelectedAddress(
//             response.data.display_name || "Không lấy được địa chỉ"
//           );
//         } catch (error) {
//           console.error("Reverse geocoding failed:", error);
//         }
//       },
//       (err) => {
//         alert("Không thể lấy vị trí hiện tại.");
//         console.error("Geolocation error:", err);
//       }
//     );
//   };

//   const formatPrice = (price) => {
//     return (price / 1000).toFixed(0) + "K";
//   };

//   return (
//     <div className="bg-light">
//       {id ? (
//         <NavigationBar primaryButtonLink="#footer" id={id} />
//       ) : (
//         <NavigationBar primaryButtonLink="#footer" />
//       )}

//       <div className="container py-4 mt-5">
//         <div className="row g-4" style={{ marginTop: "10px" }}>
//           <div className="col-lg-7">
//             <div className="card border-0 shadow-sm rounded-3 overflow-hidden">
//               <div className="card-body p-3">
//                 <div className="ratio ratio-16x9 bg-light mb-3 rounded-3 overflow-hidden">
//                   <img
//                     src={thumbnails[activeImage]}
//                     className="img-fluid w-100 h-100 object-fit-cover"
//                     alt={car.name}
//                   />
//                 </div>

//                 <div className="d-flex gap-2">
//                   {thumbnails.map((img, index) => (
//                     <button
//                       key={index}
//                       className={`btn p-0 border-2 ${
//                         activeImage === index
//                           ? "border-primary"
//                           : "border-light"
//                       } rounded-2 overflow-hidden`}
//                       onClick={() => setActiveImage(index)}
//                       style={{ width: "80px", height: "60px" }}
//                     >
//                       <img
//                         src={img}
//                         alt={`Thumbnail ${index + 1}`}
//                         className="w-100 h-100 object-fit-cover"
//                       />
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             <div className="card border-0 shadow-sm rounded-3 mt-4">
//               <div className="card-body p-4">
//                 <h3 className="fw-bold mb-4 text-dark">{car.name}</h3>

//                 <div className="row g-3 mb-4">
//                   <div className="col-6 col-md-3">
//                     <div className="p-3 bg-light rounded-3 text-center h-100">
//                       <i className="fas fa-users fa-xl text-primary mb-2"></i>
//                       <div className="fw-bold">{car.seats} chỗ</div>
//                     </div>
//                   </div>
//                   <div className="col-6 col-md-3">
//                     <div className="p-3 bg-light rounded-3 text-center h-100">
//                       <i className="fas fa-cogs fa-xl text-primary mb-2"></i>
//                       <div className="fw-bold">{car.transmission}</div>
//                     </div>
//                   </div>
//                   <div className="col-6 col-md-3">
//                     <div className="p-3 bg-light rounded-3 text-center h-100">
//                       <i className="fas fa-gas-pump fa-xl text-primary mb-2"></i>
//                       <div className="fw-bold">{car.fuel}</div>
//                     </div>
//                   </div>
//                   <div className="col-6 col-md-3">
//                     <div className="p-3 bg-light rounded-3 text-center h-100">
//                       <i className="fas fa-tachometer-alt fa-xl text-primary mb-2"></i>
//                       <div className="fw-bold">{car.fuelConsumption}</div>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="mb-4">
//                   <h5 className="fw-bold mb-3 text-dark">Mô tả</h5>
//                   <p className="text-muted mb-0">
//                     {car.description ||
//                       "This premium vehicle offers exceptional comfort and performance. Featuring the latest technology and safety features, it's perfect for both city driving and long trips."}
//                   </p>
//                 </div>

//                 {Array.isArray(car.additionsFunctions) && (
//                   <div className="row">
//                     <div className="col-md-6">
//                       {car.additionsFunctions
//                         .slice(0, Math.ceil(car.additionsFunctions.length / 2))
//                         .map((af, index) => (
//                           <div
//                             className="d-flex align-items-center mb-3"
//                             key={`af1-${index}`}
//                           >
//                             <i className="fas fa-check-circle text-success me-2"></i>
//                             <span>{af}</span>
//                           </div>
//                         ))}
//                     </div>
//                     <div className="col-md-6">
//                       {car.additionsFunctions
//                         .slice(Math.ceil(car.additionsFunctions.length / 2))
//                         .map((af, index) => (
//                           <div
//                             className="d-flex align-items-center mb-3"
//                             key={`af2-${index}`}
//                           >
//                             <i className="fas fa-check-circle text-success me-2"></i>
//                             <span>{af}</span>
//                           </div>
//                         ))}
//                     </div>
//                   </div>
//                 )}

//                 <div>
//                   <h5 className="fw-bold mb-3 text-dark">Điều khoản thuê xe</h5>
//                   <div className="alert alert-light border rounded-3">
//                     <ul className="mb-0 ps-3">
//                       <li className="mb-2">
//                         <i className="fas fa-gas-pump text-primary me-2"></i>
//                         Trả xe với bình xăng đầy
//                       </li>
//                       <li className="mb-2">
//                         <i className="fas fa-smoking-ban text-primary me-2"></i>
//                         Không hút thuốc trong xe
//                       </li>
//                       <li className="mb-2">
//                         <i className="fas fa-map-marked-alt text-primary me-2"></i>
//                         Chỉ sử dụng trong khu vực được phép
//                       </li>
//                       <li className="mb-2">
//                         <i className="fas fa-id-card text-primary me-2"></i>
//                         Yêu cầu có bằng lái xe hợp lệ
//                       </li>
//                       <li>
//                         <i className="fas fa-credit-card text-primary me-2"></i>
//                         Có thể yêu cầu đặt cọc
//                       </li>
//                     </ul>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className="col-lg-5">
//             <div
//               className="card border-0 shadow-sm rounded-3 sticky-top"
//               style={{ top: "20px" }}
//             >
//               <div className="card-body p-4">
//                 <h2 className="fw-bold mb-3 text-dark">
//                   {car.name || "Premium Vehicle"}
//                 </h2>

//                 <div className="d-flex align-items-center mb-3">
//                   <div className="d-flex align-items-center bg-primary bg-opacity-10 px-2 py-1 rounded me-3">
//                     <i className="fas fa-star text-warning me-1"></i>
//                     <span className="fw-medium">{handleRating()}</span>
//                   </div>
//                   <i className="fas fa-map-marker-alt text-danger me-1"></i>
//                   <span>{car.address || "Hanoi, Vietnam"}</span>
//                 </div>

//                 <div className="bg-light p-3 rounded-3 mb-4">
//                   <div className="d-flex align-items-end">
//                     <h3 className="text-success fw-bold mb-0">
//                       {formatPrice(car.basePrice * 6) || "500K"}
//                     </h3>
//                     <small className="text-muted fw-normal ms-2 mb-1">
//                       / 24 giờ
//                     </small>
//                   </div>
//                   <div className="d-flex align-items-end">
//                     <h5 className="fw-bold mb-0">
//                       {formatPrice(car.basePrice) || "500K"}
//                     </h5>
//                     <small className="text-muted fw-normal ms-2">/ 4 giờ</small>
//                   </div>
//                   <p className="text-muted mb-0 small">
//                     <i className="fas fa-info-circle me-1"></i> Bao gồm thuế và
//                     phí
//                   </p>
//                   {startDate && endDate && (
//                     <p className="mt-2 mb-0 small">
//                       <i className="fas fa-clock me-1"></i>
//                       Đang tính giá theo{" "}
//                       {priceOption === "4h" ? "4 giờ" : "24 giờ"}
//                     </p>
//                   )}
//                 </div>

//                 <div className="mb-4">
//                   <label className="form-label fw-bold text-dark">
//                     <i className="far fa-calendar-alt me-2 text-primary"></i>
//                     Thời gian thuê xe
//                   </label>

//                   <div className="row g-3">
//                     <div className="col-md-6">
//                       <label className="form-label small text-muted">
//                         Ngày giờ thuê xe
//                       </label>
//                       <input
//                         type="datetime-local"
//                         className="form-control rounded-2"
//                         value={startDate}
//                         onChange={(e) => setStartDate(e.target.value)}
//                       />
//                     </div>

//                     <div className="col-md-6">
//                       <label className="form-label small text-muted">
//                         Ngày giờ trả xe
//                       </label>
//                       <input
//                         type="datetime-local"
//                         className="form-control rounded-2"
//                         value={endDate}
//                         onChange={(e) => setEndDate(e.target.value)}
//                       />
//                     </div>
//                   </div>
//                 </div>

//                 <div className="mb-4">
//                   <label className="form-label fw-bold text-dark mb-3">
//                     <i className="fas fa-map-marker-alt me-2 text-primary"></i>
//                     Địa điểm nhận xe
//                   </label>

//                   <div
//                     className={`border rounded-3 p-3 mb-3 ${
//                       pickupLocation === "atCar"
//                         ? "border-success"
//                         : "border-secondary-subtle"
//                     }`}
//                     onClick={() => setPickupLocation("atCar")}
//                     style={{ cursor: "pointer" }}
//                   >
//                     <div className="form-check">
//                       <input
//                         className="form-check-input"
//                         type="radio"
//                         name="pickupLocation"
//                         id="atCar"
//                         checked={pickupLocation === "atCar"}
//                         onChange={() => setPickupLocation("atCar")}
//                       />
//                       <label
//                         className="form-check-label fw-bold"
//                         htmlFor="atCar"
//                       >
//                         Nhận xe tại vị trí xe
//                       </label>
//                     </div>
//                     <div className="mt-2 ps-4 text-muted">
//                       <i className="fas fa-map-marker-alt me-2 text-success"></i>
//                       {car.address}
//                     </div>
//                   </div>

//                   <div
//                     className={`border rounded-3 p-3 ${
//                       pickupLocation === "deliver"
//                         ? "border-success"
//                         : "border-secondary-subtle"
//                     }`}
//                     onClick={() => {
//                       setPickupLocation("deliver");
//                       setShowModal(true);
//                     }}
//                     style={{ cursor: "pointer" }}
//                   >
//                     <div className="form-check">
//                       <input
//                         className="form-check-input"
//                         type="radio"
//                         name="pickupLocation"
//                         id="deliver"
//                         checked={pickupLocation === "deliver"}
//                         onChange={() => setPickupLocation("deliver")}
//                       />
//                       <label
//                         className="form-check-label fw-bold"
//                         htmlFor="deliver"
//                       >
//                         Giao xe tận nơi
//                       </label>
//                     </div>
//                     <div className="mt-2 ps-4 text-muted">
//                       <i className="fas fa-map-marker-alt me-2 text-success"></i>
//                       {selectedAddress || (
//                         <span className="text-secondary">Chọn địa điểm</span>
//                       )}
//                     </div>
//                   </div>
//                 </div>

//                 {showModal && (
//                   <div
//                     className="modal fade show d-block"
//                     tabIndex="-1"
//                     style={{
//                       backgroundColor: "rgba(0,0,0,0.5)",
//                       zIndex: "1050 !important",
//                     }}
//                   >
//                     <div className="modal-dialog modal-dialog-centered">
//                       <div className="modal-content">
//                         <div className="modal-header">
//                           <h5 className="modal-title">Địa điểm giao nhận xe</h5>
//                           <button
//                             type="button"
//                             className="btn-close"
//                             onClick={() => setShowModal(false)}
//                           ></button>
//                         </div>
//                         <div className="modal-body">
//                           {/* Input tìm kiếm */}
//                           <div className="input-group mb-3">
//                             <span className="input-group-text bg-white">
//                               <i className="fas fa-map-marker-alt text-success"></i>
//                             </span>
//                             <input
//                               type="text"
//                               className="form-control"
//                               placeholder="Tìm và chọn địa điểm"
//                               value={searchInput}
//                               onChange={(e) => {
//                                 setSearchInput(e.target.value);
//                                 handleSearch();
//                               }}
//                             />
//                           </div>

//                           {/* Danh sách gợi ý địa điểm */}
//                           {searchResults.map((result, idx) => (
//                             <div
//                               key={idx}
//                               className={`p-2 border rounded mb-2 ${
//                                 selectedAddress === result.fullAddress
//                                   ? "bg-light border-success"
//                                   : ""
//                               }`}
//                               style={{ cursor: "pointer" }}
//                               onClick={() =>
//                                 setSelectedAddress(result.fullAddress)
//                               }
//                             >
//                               <i className="fas fa-map-pin me-2 text-primary"></i>
//                               {result.fullAddress}
//                             </div>
//                           ))}

//                           <button
//                             className="btn btn-outline-secondary w-100 mt-3"
//                             onClick={getCurrentLocation}
//                           >
//                             <i className="fas fa-crosshairs me-2"></i>Địa điểm
//                             hiện tại
//                           </button>
//                         </div>

//                         <div className="modal-footer border-0">
//                           <button
//                             className="btn btn-success w-100"
//                             onClick={() => {
//                               setPickupLocation("deliver");
//                               setShowModal(false);
//                             }}
//                           >
//                             XÁC NHẬN
//                           </button>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 )}

//                 <div className="mb-4">
//                   <label className="form-label fw-bold text-dark">
//                     <i className="fas fa-car me-2 text-primary"></i>Số lượng
//                   </label>
//                   <div className="input-group w-100">
//                     <button
//                       className="btn btn-outline-secondary rounded-start-2"
//                       type="button"
//                       onClick={() => setQuantity(Math.max(1, quantity - 1))}
//                     >
//                       <i className="fas fa-minus"></i>
//                     </button>
//                     <input
//                       type="text"
//                       className="form-control text-center border-secondary"
//                       value={quantity}
//                       readOnly
//                     />
//                     <button
//                       className="btn btn-outline-secondary rounded-end-2"
//                       type="button"
//                       onClick={() => setQuantity(quantity + 1)}
//                     >
//                       <i className="fas fa-plus"></i>
//                     </button>
//                   </div>
//                 </div>

//                 <div className="border-top pt-3 mb-4">
//                   <div className="border-top pt-3 mb-4">
//                     <div className="d-flex justify-content-between mb-2">
//                       <span className="text-muted">Tổng phụ ({quantity})</span>
//                       <span className="fw-medium">
//                         {formatPrice(
//                           (priceOption === "4h"
//                             ? car.basePrice
//                             : car.basePrice * 6) * quantity
//                         )}
//                       </span>
//                     </div>
//                     <div className="d-flex justify-content-between mb-2">
//                       <span className="text-muted">Giảm giá</span>
//                       <span className="text-success fw-medium">
//                         -
//                         {formatPrice(
//                           (priceOption === "4h"
//                             ? car.basePrice
//                             : car.basePrice * 6) *
//                             0.1 *
//                             quantity
//                         )}
//                       </span>
//                     </div>
//                     <div className="d-flex justify-content-between fw-bold fs-5 mt-3 pt-2 border-top">
//                       <span>Tổng tiền</span>
//                       <span className="text-primary">
//                         {formatPrice(totalPrice)}
//                       </span>
//                     </div>
//                   </div>
//                 </div>

//                 <button className="btn btn-primary w-100 py-3 fw-bold rounded-2">
//                   <i className="fas fa-check-circle me-2"></i>Đặt ngay
//                 </button>

//                 <div className="text-center mt-3">
//                   <p className="text-muted small mb-0">
//                     <i className="fas fa-shield-alt me-1"></i> Hủy miễn phí
//                     trước khi nhận hàng 24 giờ
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="mt-5 pt-4">
//           <div className="d-flex justify-content-between align-items-center mb-4">
//             <h3 className="fw-bold mb-0 text-dark">Các xe cùng thương hiệu</h3>
//             <a
//               href={id !== undefined ? `/vehicles/${id}` : `/vehicles`}
//               className="btn btn-sm btn-outline-primary rounded-2"
//             >
//               Xem tất cả <i className="fas fa-arrow-right ms-1"></i>
//             </a>
//           </div>

//           <div className="row g-4">
//             {similarCars.length > 0 ? (
//               <div
//                 id="vehicleCarousel"
//                 className="carousel slide"
//                 data-bs-ride="carousel"
//               >
//                 <div className="carousel-inner">
//                   {chunkArray(similarCars, 4).map((carGroup, groupIndex) => (
//                     <div
//                       className={`carousel-item ${
//                         groupIndex === 0 ? "active" : ""
//                       }`}
//                       key={groupIndex}
//                     >
//                       <div className="row g-4">
//                         {carGroup.map((c, index) => (
//                           <div className="col-md-6 col-lg-3" key={index}>
//                             <VehicleCard
//                               id={id}
//                               carId={c._id}
//                               image={c.image}
//                               title={c.name}
//                               address={c.address}
//                               price={c.basePrice}
//                               seat={c.seats}
//                               transmission={c.transmission}
//                               fuel={c.fuel}
//                               discountPercent={10}
//                             />
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   ))}
//                 </div>

//                 <button
//                   class="position-absolute top-50 start-0 translate-middle-y btn btn-light rounded-circle shadow d-flex align-items-center justify-content-center"
//                   style={{ width: "40px", height: "40px" }}
//                   type="button"
//                   data-bs-target="#vehicleCarousel"
//                   data-bs-slide="prev"
//                 >
//                   <i class="fas fa-chevron-left"></i>
//                 </button>
//                 <button
//                   class="position-absolute top-50 end-0 translate-middle-y btn btn-light rounded-circle shadow d-flex align-items-center justify-content-center"
//                   style={{ width: "40px", height: "40px" }}
//                   type="button"
//                   data-bs-target="#vehicleCarousel"
//                   data-bs-slide="next"
//                 >
//                   <i class="fas fa-chevron-right"></i>
//                 </button>
//               </div>
//             ) : (
//               <div className="text-center fs-4 fw-bold text-danger">
//                 Hiện không có xe nào! Chúng tôi xin lỗi về sự bất tiện này{" "}
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       <Footer />
//     </div>
//   );
// }

// export default CarDetail;
