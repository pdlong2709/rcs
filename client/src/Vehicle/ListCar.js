import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import axios from "axios";
import NavigationBar from "../Component/NavigationBar";
import { useParams } from "react-router-dom";
import Footer from "../Component/Footer";
import VehicleCard from "../Component/VehicleCard";
import FilterModal from "./FilterModal";
import FilterButton from "./FilterButton";
import ActiveFilterTags from "./ActiveFilterTags";
import Pagination from "./Pagination";
import NoResults from "./NoResults";

function ListCar() {
  const { id } = useParams();
  const [cars, setCars] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(8);

  const [showModalSeat, setShowModalSeat] = useState(false);
  const [showModalBrand, setShowModalBrand] = useState(false);
  const [showModalTransmission, setShowModalTransmission] = useState(false);
  const [showModalFuel, setShowModalFuel] = useState(false);
  const [showModalLocation, setShowModalLocation] = useState(false);

  const [availableSeats, setAvailableSeats] = useState([]);
  const [availableBrands, setAvailableBrands] = useState([]);
  const [availableTransmissions, setAvailableTransmissions] = useState([]);
  const [availableFuels, setAvailableFuels] = useState([]);
  const [availableLocations, setAvailableLocations] = useState([]);

  const [selectedSeats, setSelectedSeats] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedTransmissions, setSelectedTransmissions] = useState([]);
  const [selectedFuels, setSelectedFuels] = useState([]);
  const [selectedLocations, setSelectedLocations] = useState([]);

  useEffect(() => {
    fetchCars();
  }, [
    page,
    selectedSeats,
    selectedBrands,
    selectedTransmissions,
    selectedFuels,
    selectedLocations,
  ]);

  const fetchCars = async () => {
    try {
      const params = new URLSearchParams();
      params.append("page", page);
      params.append("limit", limit);

      if (selectedSeats.length > 0)
        params.append("seat", selectedSeats.join(","));
      if (selectedBrands.length > 0)
        params.append("brand", selectedBrands.join(","));
      if (selectedTransmissions.length > 0)
        params.append("transmission", selectedTransmissions.join(","));
      if (selectedFuels.length > 0)
        params.append("fuel", selectedFuels.join(","));
      if (selectedLocations.length > 0)
        params.append("location", selectedLocations.join(","));

      const response = await axios.get(
        `http://localhost:9999/cars/filter?${params.toString()}`
      );

      setCars(response.data.data);
      setTotal(response.data.total);
      setLimit(response.data.limit);

      if (availableSeats.length === 0) {
        setAvailableSeats([...new Set(response.data.data.map((c) => c.seats))]);
      }
      if (availableBrands.length === 0) {
        setAvailableBrands([
          ...new Set(response.data.data.map((c) => c.brand)),
        ]);
      }
      if (availableTransmissions.length === 0) {
        setAvailableTransmissions([
          ...new Set(response.data.data.map((c) => c.transmission)),
        ]);
      }
      if (availableFuels.length === 0) {
        setAvailableFuels([...new Set(response.data.data.map((c) => c.fuel))]);
      }
      if (availableLocations.length === 0) {
        setAvailableLocations([
          ...new Set(response.data.data.map((c) => c.address)),
        ]);
      }
    } catch (error) {
      console.error("Error fetching cars:", error);
    }
  };

  const totalPages = Math.ceil(total / limit);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setPage(newPage);
    }
  };

  const handleLocation = (location) => {
    const format = location.split(", ");
    return format[1];
  };

  const toggleSeat = (seat) => {
    setSelectedSeats((prev) =>
      prev.includes(seat) ? prev.filter((s) => s !== seat) : [...prev, seat]
    );
    setPage(1);
  };

  const toggleBrand = (brand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
    setPage(1);
  };

  const toggleTransmission = (transmission) => {
    setSelectedTransmissions((prev) =>
      prev.includes(transmission)
        ? prev.filter((t) => t !== transmission)
        : [...prev, transmission]
    );
    setPage(1);
  };

  const toggleFuel = (fuel) => {
    setSelectedFuels((prev) =>
      prev.includes(fuel) ? prev.filter((f) => f !== fuel) : [...prev, fuel]
    );
    setPage(1);
  };

  const toggleLocation = (location) => {
    setSelectedLocations((prev) =>
      prev.includes(location)
        ? prev.filter((l) => l !== location)
        : [...prev, location]
    );
    setPage(1);
  };

  const resetAllFilters = () => {
    setSelectedSeats([]);
    setSelectedBrands([]);
    setSelectedTransmissions([]);
    setSelectedFuels([]);
    setSelectedLocations([]);
    setPage(1);
  };

  const activeFilters = [
    ...selectedSeats.map((seat) => ({
      type: "seat",
      value: seat,
      displayValue: `${seat} chỗ`,
    })),
    ...selectedBrands.map((brand) => ({
      type: "brand",
      value: brand,
      displayValue: brand,
    })),
    ...selectedTransmissions.map((transmission) => ({
      type: "transmission",
      value: transmission,
      displayValue: transmission,
    })),
    ...selectedFuels.map((fuel) => ({
      type: "fuel",
      value: fuel,
      displayValue: fuel,
    })),
    ...selectedLocations.map((location) => ({
      type: "location",
      value: location,
      displayValue: handleLocation(location),
    })),
  ];

  const handleRemoveFilter = (type, value) => {
    switch (type) {
      case "seat":
        toggleSeat(value);
        break;
      case "brand":
        toggleBrand(value);
        break;
      case "transmission":
        toggleTransmission(value);
        break;
      case "fuel":
        toggleFuel(value);
        break;
      case "location":
        toggleLocation(value);
        break;
      default:
        break;
    }
  };

  const hasActiveFilters = activeFilters.length > 0;

  return (
    <div>
      {id ? (
        <NavigationBar primaryButtonLink="#footer" id={id} />
      ) : (
        <NavigationBar primaryButtonLink="#footer" />
      )}
      <section className="pt-3 mb-5">
        <div
          className="d-flex justify-content-between align-items-center flex-wrap px-3 py-2"
          style={{ marginTop: "80px" }}
        >
          <div className="d-flex gap-2 flex-wrap">
            <button
              className={`btn ${
                hasActiveFilters ? "btn-outline-success" : "btn-success"
              } rounded-pill px-3`}
              onClick={resetAllFilters}
            >
              Tất cả
            </button>

            <FilterButton
              icon="fas fa-car-side"
              label="Chỗ ngồi"
              count={selectedSeats.length}
              isActive={selectedSeats.length > 0}
              onClick={() => setShowModalSeat(true)}
            />

            {showModalSeat && (
              <FilterModal
                title="Select Seat Options"
                icon="fas fa-car-side"
                onClose={() => setShowModalSeat(false)}
                onSubmit={() => setShowModalSeat(false)}
              >
                <div className="row g-2">
                  {availableSeats.map((seat) => (
                    <div className="col-6" key={seat}>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          checked={selectedSeats.includes(seat)}
                          onChange={() => toggleSeat(seat)}
                          id={`seat-${seat}`}
                        />
                        <label
                          className="form-check-label"
                          htmlFor={`seat-${seat}`}
                        >
                          {seat} chỗ
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </FilterModal>
            )}

            <FilterButton
              icon="fas fa-circle-notch"
              label="Thương hiệu"
              count={selectedBrands.length}
              isActive={selectedBrands.length > 0}
              onClick={() => setShowModalBrand(true)}
            />

            {showModalBrand && (
              <FilterModal
                title="Select Brand Options"
                icon="fas fa-circle-notch"
                onClose={() => setShowModalBrand(false)}
                onSubmit={() => setShowModalBrand(false)}
              >
                <div className="row g-2">
                  {availableBrands.map((brand) => (
                    <div className="col-6" key={brand}>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          checked={selectedBrands.includes(brand)}
                          onChange={() => toggleBrand(brand)}
                          id={`brand-${brand}`}
                        />
                        <label
                          className="form-check-label"
                          htmlFor={`brand-${brand}`}
                        >
                          {brand}
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </FilterModal>
            )}

            <FilterButton
              icon="fas fa-project-diagram"
              label="Truyền động"
              count={selectedTransmissions.length}
              isActive={selectedTransmissions.length > 0}
              onClick={() => setShowModalTransmission(true)}
            />

            {showModalTransmission && (
              <FilterModal
                title="Select Transmission Options"
                icon="fas fa-project-diagram"
                onClose={() => setShowModalTransmission(false)}
                onSubmit={() => setShowModalTransmission(false)}
              >
                <div className="row g-2">
                  {availableTransmissions.map((transmission) => (
                    <div className="col-6" key={transmission}>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          checked={selectedTransmissions.includes(transmission)}
                          onChange={() => toggleTransmission(transmission)}
                          id={`transmission-${transmission}`}
                        />
                        <label
                          className="form-check-label"
                          htmlFor={`transmission-${transmission}`}
                        >
                          {transmission}
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </FilterModal>
            )}

            <FilterButton
              icon="fas fa-gas-pump"
              label="Nhiên liệu"
              count={selectedFuels.length}
              isActive={selectedFuels.length > 0}
              onClick={() => setShowModalFuel(true)}
            />

            {showModalFuel && (
              <FilterModal
                title="Select Fuel Options"
                icon="fas fa-gas-pump"
                onClose={() => setShowModalFuel(false)}
                onSubmit={() => setShowModalFuel(false)}
              >
                <div className="row g-2">
                  {availableFuels.map((fuel) => (
                    <div className="col-6" key={fuel}>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          checked={selectedFuels.includes(fuel)}
                          onChange={() => toggleFuel(fuel)}
                          id={`fuel-${fuel}`}
                        />
                        <label
                          className="form-check-label"
                          htmlFor={`fuel-${fuel}`}
                        >
                          {fuel}
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </FilterModal>
            )}

            <FilterButton
              icon="fas fa-map-marker-alt"
              label="Địa điểm"
              count={selectedLocations.length}
              isActive={selectedLocations.length > 0}
              onClick={() => setShowModalLocation(true)}
            />

            {showModalLocation && (
              <FilterModal
                title="Select Location Options"
                icon="fas fa-map-marker-alt"
                onClose={() => setShowModalLocation(false)}
                onSubmit={() => setShowModalLocation(false)}
              >
                <div className="row g-2">
                  {availableLocations.map((location) => (
                    <div className="col-6" key={location}>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          checked={selectedLocations.includes(location)}
                          onChange={() => toggleLocation(location)}
                          id={`location-${location}`}
                        />
                        <label
                          className="form-check-label"
                          htmlFor={`location-${location}`}
                        >
                          {handleLocation(location)}
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </FilterModal>
            )}
          </div>
          <div>
            <button className="btn btn-outline-success rounded-pill px-3 d-flex align-items-center gap-2">
              <i
                className="fas fa-arrow-up fa-sm"
                style={{ transform: "rotate(180deg)" }}
              ></i>
              <span>Order By</span>
            </button>
          </div>
        </div>

        <ActiveFilterTags
          filters={activeFilters}
          onRemove={handleRemoveFilter}
        />

        <div className="container">
          {cars.length > 0 ? (
            <>
              <div className="row g-4">
                {cars.map((c, index) => (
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
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </>
          ) : (
            <NoResults onReset={resetAllFilters} />
          )}
        </div>
      </section>
      <section id="footer">
        <Footer />
      </section>
    </div>
  );
}

export default ListCar;
