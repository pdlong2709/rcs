import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import axios from "axios";
import { useParams } from "react-router-dom";
import NavigationBar from "../Component/NavigationBar";
import Footer from "../Component/Footer";
import CarImageGallery from "./CarImageGallery";
import CarSpecifications from "./CarSpecifications";
import RentalForm from "./RentalForm";
import SimilarCars from "./SimilarCars";

function CarDetail() {
  const { id, carId } = useParams();
  const [car, setCar] = useState({});
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [pickupLocation, setPickupLocation] = useState("");
  const [similarCars, setSimilarCars] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState("");
  const [priceOption, setPriceOption] = useState("4h");
  const [totalPrice, setTotalPrice] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const feedbacksPerPage = 2;

  const indexOfLastFeedback = currentPage * feedbacksPerPage;
  const indexOfFirstFeedback = indexOfLastFeedback - feedbacksPerPage;
  const currentFeedbacks = feedbacks.slice(indexOfFirstFeedback, indexOfLastFeedback);
  const totalPages = Math.ceil(feedbacks.length / feedbacksPerPage);

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(prev => prev + 1);
  };

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(prev => prev - 1);
  };

  useEffect(() => {
    axios
      .get(`http://localhost:9999/cars/${carId}`)
      .then((res) => setCar(res.data.data))
      .catch((err) => console.log(err));
  }, [carId]);

  useEffect(() => {
    if (car && car._id) {
      axios
        .get(`http://localhost:9999/cars/getAllCarsByBrand?brand=${car.brand}`)
        .then((res) => {
          setSimilarCars(res.data.data);
        })
        .catch((err) => console.log(err));

      axios
        .get(`http://localhost:9999/feedbacks/car/${car._id}`)
        .then((res) => setFeedbacks(res.data.data))
        .catch((err) => console.log(err));
    }
  }, [car]);

  function handleRating() {
    if (feedbacks.length === 0) return "0.0";
    let s = 0;
    for (let i = 0; i < feedbacks.length; i++) {
      s += feedbacks[i].rating;
    }
    return (s / feedbacks.length).toFixed(1);
  }

  const formatPrice = (price) => {
    return (price / 1000).toFixed(0) + "K";
  };

  return (
    <div className="bg-light">
      {id ? (
        <NavigationBar primaryButtonLink="#footer" id={id} />
      ) : (
        <NavigationBar primaryButtonLink="#footer" />
      )}

      <div className="container py-4 mt-3">
        <div className="row g-4" style={{ marginTop: "10px" }}>
          <div className="col-lg-7">
            <CarImageGallery
              images={[car.image?.url, car.imageFront?.url, car.imageBack?.url, car.imageLeft?.url]}
              activeImage={activeImage}
              setActiveImage={setActiveImage}
            />
            <CarSpecifications car={car} />
          </div>

          <div className="col-lg-5">
            <RentalForm
              id={id}
              car={car}
              startDate={startDate}
              setStartDate={setStartDate}
              endDate={endDate}
              setEndDate={setEndDate}
              quantity={quantity}
              setQuantity={setQuantity}
              pickupLocation={pickupLocation}
              setPickupLocation={setPickupLocation}
              selectedAddress={selectedAddress}
              setSelectedAddress={setSelectedAddress}
              totalPrice={totalPrice}
              setTotalPrice={setTotalPrice}
              priceOption={priceOption}
              setPriceOption={setPriceOption}
              formatPrice={formatPrice}
              handleRating={handleRating}
            />
          </div>
        </div>
        <br />
        <div className="col-md-7">
          <div
            className="card border-0 shadow-sm rounded-3 sticky-top mt-10"
            style={{ top: "20px" }}
          >
            <h4 className="mb-3 ">Khách hàng đánh giá</h4>
            {feedbacks.length === 0 ? (
              <p className="text-muted">Chưa có đánh giá nào cho xe này.</p>
            ) : (
              <>
                <div className="list-group mb-3">
                  {currentFeedbacks.map((f, index) => (
                    <div key={index} className="list-group-item list-group-item-action mb-2 border rounded">
                      <div className="d-flex align-items-center mb-2">
                        <img
                          src={f.user?.avatar || "https://via.placeholder.com/40"}
                          alt={f.user?.name}
                          className="rounded-circle me-3"
                          width="40"
                          height="40"
                        />
                        <div>
                          <strong>{f.user?.name || "Người dùng ẩn danh"}</strong><br />
                          <small className="text-muted">{f.user?.national || "Việt Nam"}</small>
                        </div>
                      </div>
                      <div>
                        <span className="badge bg-warning text-dark mb-1">
                          ⭐ {f.rating}/5
                        </span>
                        <p className="mb-0">{f.content}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="d-flex justify-content-between">
                  <button
                    className="btn btn-outline-secondary"
                    disabled={currentPage === 1}
                    onClick={handlePrevPage}
                  >
                    ← Trang trước
                  </button>
                  <span>Trang {currentPage} / {totalPages}</span>
                  <button
                    className="btn btn-outline-secondary"
                    disabled={currentPage === totalPages}
                    onClick={handleNextPage}
                  >
                    Trang sau →
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
        <SimilarCars similarCars={similarCars} id={id} />
      </div>

      <Footer />
    </div>
  );
}

export default CarDetail;