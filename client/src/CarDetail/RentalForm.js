import React, { useState, useEffect, useRef } from "react";
import LocationModal from "./LocationModal";
import PriceSummary from "./PriceSummary";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const RentalForm = ({
  id,
  car,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  quantity,
  setQuantity,
  pickupLocation,
  setPickupLocation,
  selectedAddress,
  setSelectedAddress,
  totalPrice,
  setTotalPrice,
  priceOption,
  setPriceOption,
  formatPrice,
  handleRating,
}) => {
  const [showModal, setShowModal] = useState(false);
  const [searchInput, setSearchInput] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const dateErrorRef = useRef(null);
  const pickupErrorRef = useRef(null);
  const addressErrorRef = useRef(null);
  console.log("token: " +token)

  useEffect(() => {
    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);

      const newErrors = {};

      if (start >= end) {
        newErrors.date = "Thời gian trả xe phải sau thời gian thuê xe";
      } else if (start < new Date()) {
        newErrors.date = "Không thể đặt xe trong quá khứ";
      }

      setErrors(newErrors);

      if (Object.keys(newErrors).length === 0) {
        calculatePrice(start, end);
      } else {
        setTotalPrice(0);
      }
    }
  }, [startDate, endDate, quantity]);

  const calculatePrice = (start, end) => {
    const newErrors = {};
    const diffInHours = (end - start) / (1000 * 60 * 60);
    const diffInDays = diffInHours / 24;

    let calculatedPrice = 0;

    if (diffInHours < 4) {
      newErrors.date = "Thời gian thuê tối thiểu là 4h";
      setErrors(newErrors);
      setTotalPrice(0);
      return;
    } else if (diffInHours <= 24) {
      const hourlyRate = car.basePrice / 4;
      if (diffInHours <= 4) {
        calculatedPrice = car.basePrice * quantity;
      } else {
        calculatedPrice =
          (car.basePrice + (diffInHours - 4) * hourlyRate * 0.1) * quantity;
      }
      setPriceOption("4h");
    } else {
      const dailyRate = car.basePrice * 6;
      if (diffInDays <= 1) {
        calculatedPrice = dailyRate * quantity;
      } else {
        calculatedPrice =
          (dailyRate + Math.floor(diffInDays - 1) * dailyRate * 0.5) * quantity;
      }
      setPriceOption("24h");
    }

    setTotalPrice(calculatedPrice);
  };

  const handleSearch = async () => {
    if (!searchInput) return;

    try {
      const response = await axios.get(
        "https://nominatim.openstreetmap.org/search",
        {
          params: {
            q: `${searchInput}, Việt Nam`,
            format: "json",
            addressdetails: 1,
            limit: 5,
          },
        }
      );

      const results = response.data.map((place) => ({
        fullAddress: place.display_name,
        lat: place.lat,
        lon: place.lon,
      }));

      setSearchResults(results);
    } catch (error) {
      console.error("Search failed:", error);
    }
  };

  const getCurrentLocation = () => {
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;

        try {
          const response = await axios.get(
            "https://nominatim.openstreetmap.org/reverse",
            {
              params: {
                lat: latitude,
                lon: longitude,
                format: "json",
              },
            }
          );

          setSelectedAddress(
            response.data.display_name || "Không lấy được địa chỉ"
          );
        } catch (error) {
          console.error("Reverse geocoding failed:", error);
        }
      },
      (err) => {
        alert("Không thể lấy vị trí hiện tại.");
        console.error("Geolocation error:", err);
      }
    );
  };

  const handleTimeChange = (e, isStartDate) => {
    const value = e.target.value;
    const [hours, minutes] = value.split(":");
    const date = isStartDate ? startDate : endDate;

    if (date) {
      const dateObj = new Date(date);
      dateObj.setHours(parseInt(hours, 10));
      dateObj.setMinutes(parseInt(minutes, 10));
      dateObj.setSeconds(0);

      const year = dateObj.getFullYear();
      const month = String(dateObj.getMonth() + 1).padStart(2, "0");
      const day = String(dateObj.getDate()).padStart(2, "0");
      const hour = String(dateObj.getHours()).padStart(2, "0");
      const minute = String(dateObj.getMinutes()).padStart(2, "0");

      const formattedDate = `${year}-${month}-${day}T${hour}:${minute}`;

      if (isStartDate) {
        setStartDate(formattedDate);
      } else {
        setEndDate(formattedDate);
      }
    }
  };

  const handleDateChange = (e, isStartDate) => {
    const value = e.target.value;
    const date = new Date(value);

    let hours = 0;
    let minutes = 0;

    if (isStartDate) {
      if (startDate) {
        const startDateObj = new Date(startDate);
        hours = startDateObj.getHours();
        minutes = startDateObj.getMinutes();
      } else {
        const now = new Date();
        hours = now.getHours() + 1;
        minutes = 0;
      }
    } else {
      if (endDate) {
        const endDateObj = new Date(endDate);
        hours = endDateObj.getHours();
        minutes = endDateObj.getMinutes();
      } else {
        if (startDate) {
          const startDateObj = new Date(startDate);
          hours = startDateObj.getHours() + 1;
          minutes = startDateObj.getMinutes();
        } else {
          const now = new Date();
          hours = now.getHours() + 2;
          minutes = 0;
        }
      }
    }

    date.setHours(hours);
    date.setMinutes(minutes);
    date.setSeconds(0);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hour = String(date.getHours()).padStart(2, "0");
    const minute = String(date.getMinutes()).padStart(2, "0");

    const formattedDate = `${year}-${month}-${day}T${hour}:${minute}`;

    if (isStartDate) {
      setStartDate(formattedDate);
    } else {
      setEndDate(formattedDate);
    }
  };

  const scrollToError = (ref) => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const handleBookNow = () => {
    const newErrors = {};

    if (!token) {
      newErrors.auth = "Vui lòng đăng nhập để thuê xe";
    }

    if (!startDate || !endDate) {
      newErrors.date = "Vui lòng chọn thời gian thuê và trả xe";
    } else {
      const start = new Date(startDate);
      const end = new Date(endDate);

      if (start >= end) {
        newErrors.date = "Thời gian trả xe phải sau thời gian thuê xe";
      }

      if (start < new Date()) {
        newErrors.date = "Không thể đặt xe trong quá khứ";
      }
    }

    if (!pickupLocation) {
      newErrors.pickupLocation = "Vui lòng chọn phương thức nhận xe";
    }

    if (pickupLocation === "deliver" && !selectedAddress) {
      newErrors.address = "Vui lòng chọn địa điểm giao xe";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      if (newErrors.auth) {
        alert("Vui lòng đăng nhập để đặt xe");
        navigate("/login");
      } else if (newErrors.date) {
        scrollToError(dateErrorRef);
      } else if (newErrors.pickupLocation) {
        scrollToError(pickupErrorRef);
      } else if (newErrors.address) {
        scrollToError(addressErrorRef);
      }
      return;
    }

    navigate("/bookingProcess", {
      state: {
        id,
        car,
        totalPrice,
        bookingDetails: {
          startDate,
          endDate,
          pickupLocation:
            pickupLocation === "atCar" ? car.address : selectedAddress,
          quantity,
        },
      },
    });
  };

  const generateTimeOptions = () => {
    const options = [];
    for (let i = 0; i < 24; i++) {
      const hour = i.toString().padStart(2, "0");
      options.push(
        <option key={i} value={`${hour}:00`}>
          {hour}:00
        </option>
      );
    }
    return options;
  };

  const getLocalTimeString = (dateString) => {
    if (!dateString) return "00:00";
    const date = new Date(dateString);
    const hours = date.getHours().toString().padStart(2, "0");
    return `${hours}:00`;
  };

  return (
    <div
      className="card border-0 shadow-sm rounded-3 sticky-top"
      style={{ top: "20px" }}
    >
      <div className="card-body p-4">
        <h2 className="fw-bold mb-3 text-dark">
          {car.name || "Premium Vehicle"}
        </h2>

        <div className="d-flex align-items-center mb-3">
          <div className="d-flex align-items-center bg-primary bg-opacity-10 px-2 py-1 rounded me-3">
            <i className="fas fa-star text-warning me-1"></i>
            <span className="fw-medium">{handleRating()}</span>
          </div>
          <i className="fas fa-map-marker-alt text-danger me-1"></i>
          <span>{car.address || "Hanoi, Vietnam"}</span>
        </div>

        <div className="bg-light p-3 rounded-3 mb-4">
          <div className="d-flex align-items-end">
            <h3 className="text-success fw-bold mb-0">
              {formatPrice(car.basePrice * 6) || "500K"}
            </h3>
            <small className="text-muted fw-normal ms-2 mb-1">/ 24 giờ</small>
          </div>
          <div className="d-flex align-items-end">
            <h5 className="fw-bold mb-0">
              {formatPrice(car.basePrice) || "500K"}
            </h5>
            <small className="text-muted fw-normal ms-2">/ 4 giờ</small>
          </div>
          <p className="text-muted mb-0 small">
            <i className="fas fa-info-circle me-1"></i> Bao gồm thuế và phí
          </p>
          {startDate && endDate && !errors.date && (
            <p className="mt-2 mb-0 small">
              <i className="fas fa-clock me-1"></i>
              Đang tính giá theo {priceOption === "4h" ? "4 giờ" : "24 giờ"}
            </p>
          )}
        </div>

        <div className="mb-4" ref={dateErrorRef}>
          <label className="form-label fw-bold text-dark">
            <i className="far fa-calendar-alt me-2 text-primary"></i>
            Thời gian thuê xe
          </label>

          {errors.date && (
            <div className="alert alert-danger py-2 mb-3 small">
              {errors.date}
            </div>
          )}

          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label small text-muted">
                Ngày thuê xe
              </label>
              <input
                type="date"
                className={`form-control rounded-2 ${
                  errors.date ? "is-invalid" : ""
                }`}
                value={startDate ? startDate.split("T")[0] : ""}
                min={new Date().toISOString().slice(0, 10)}
                onChange={(e) => handleDateChange(e, true)}
              />
              <label className="form-label small text-muted mt-2">
                Giờ thuê xe
              </label>
              <select
                className={`form-control rounded-2 ${
                  errors.date ? "is-invalid" : ""
                }`}
                value={getLocalTimeString(startDate)}
                onChange={(e) => handleTimeChange(e, true)}
              >
                {generateTimeOptions()}
              </select>
            </div>

            <div className="col-md-6">
              <label className="form-label small text-muted">Ngày trả xe</label>
              <input
                type="date"
                className={`form-control rounded-2 ${
                  errors.date ? "is-invalid" : ""
                }`}
                value={endDate ? endDate.split("T")[0] : ""}
                min={
                  startDate
                    ? startDate.split("T")[0]
                    : new Date().toISOString().slice(0, 10)
                }
                onChange={(e) => handleDateChange(e, false)}
              />
              <label className="form-label small text-muted mt-2">
                Giờ trả xe
              </label>
              <select
                className={`form-control rounded-2 ${
                  errors.date ? "is-invalid" : ""
                }`}
                value={getLocalTimeString(endDate)}
                onChange={(e) => handleTimeChange(e, false)}
              >
                {generateTimeOptions()}
              </select>
            </div>
          </div>
        </div>

        <div className="mb-4" ref={pickupErrorRef}>
          <label className="form-label fw-bold text-dark mb-3">
            <i className="fas fa-map-marker-alt me-2 text-primary"></i>
            Địa điểm nhận xe
          </label>

          {errors.pickupLocation && (
            <div className="alert alert-danger py-2 mb-3 small">
              {errors.pickupLocation}
            </div>
          )}

          <div
            className={`border rounded-3 p-3 mb-3 ${
              pickupLocation === "atCar"
                ? "border-success"
                : "border-secondary-subtle"
            }`}
            onClick={() => setPickupLocation("atCar")}
            style={{ cursor: "pointer" }}
          >
            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="pickupLocation"
                id="atCar"
                checked={pickupLocation === "atCar"}
                onChange={() => setPickupLocation("atCar")}
              />
              <label className="form-check-label fw-bold" htmlFor="atCar">
                Nhận xe tại vị trí xe
              </label>
            </div>
            <div className="mt-2 ps-4 text-muted">
              <i className="fas fa-map-marker-alt me-2 text-success"></i>
              {car.address}
            </div>
          </div>

          <div
            className={`border rounded-3 p-3 ${
              pickupLocation === "deliver"
                ? "border-success"
                : "border-secondary-subtle"
            }`}
            onClick={() => {
              setPickupLocation("deliver");
              setShowModal(true);
            }}
            style={{ cursor: "pointer" }}
          >
            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="pickupLocation"
                id="deliver"
                checked={pickupLocation === "deliver"}
                onChange={() => setPickupLocation("deliver")}
              />
              <label className="form-check-label fw-bold" htmlFor="deliver">
                Giao xe tận nơi
              </label>
            </div>
            <div className="mt-2 ps-4 text-muted" ref={addressErrorRef}>
              <i className="fas fa-map-marker-alt me-2 text-success"></i>
              {selectedAddress || (
                <span className="text-secondary">Chọn địa điểm</span>
              )}
            </div>
          </div>

          {errors.address && (
            <div className="alert alert-danger py-2 mt-2 small">
              {errors.address}
            </div>
          )}
        </div>

        {showModal && (
          <LocationModal
            showModal={showModal}
            setShowModal={setShowModal}
            searchInput={searchInput}
            setSearchInput={setSearchInput}
            searchResults={searchResults}
            setSelectedAddress={setSelectedAddress}
            selectedAddress={selectedAddress}
            getCurrentLocation={getCurrentLocation}
            handleSearch={handleSearch}
            setPickupLocation={setPickupLocation}
          />
        )}

        <PriceSummary
          quantity={quantity}
          priceOption={priceOption}
          car={car}
          totalPrice={totalPrice}
          formatPrice={formatPrice}
          startDate={startDate}
          endDate={endDate}
        />

        <button
          className="btn btn-primary w-100 py-3 fw-bold rounded-2"
          onClick={handleBookNow}
        >
          <i className="fas fa-check-circle me-2"></i>Đặt ngay
        </button>

        <div className="text-center mt-3">
          <p className="text-muted small mb-0">
            <i className="fas fa-shield-alt me-1"></i> Hủy miễn phí trước khi
            nhận hàng 24 giờ
          </p>
        </div>
      </div>
    </div>
  );
};

export default RentalForm;
