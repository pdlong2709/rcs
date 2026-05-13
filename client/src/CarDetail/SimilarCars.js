import React from "react";
import VehicleCard from "../Component/VehicleCard";

const SimilarCars = ({ similarCars, id }) => {
  const chunkArray = (arr, size) => {
    return arr.reduce(
      (acc, _, i) => (i % size === 0 ? [...acc, arr.slice(i, i + size)] : acc),
      []
    );
  };

  return (
    <div className="mt-5 pt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold mb-0 text-dark">Các xe cùng thương hiệu</h3>
        <a
          href={id !== undefined ? `/vehicles/${id}` : `/vehicles`}
          className="btn btn-sm btn-outline-primary rounded-2"
        >
          Xem tất cả <i className="fas fa-arrow-right ms-1"></i>
        </a>
      </div>

      <div className="row g-4">
        {similarCars.length > 0 ? (
          <div
            id="vehicleCarousel"
            className="carousel slide"
            data-bs-ride="carousel"
          >
            <div className="carousel-inner">
              {chunkArray(similarCars, 4).map((carGroup, groupIndex) => (
                <div
                  className={`carousel-item ${groupIndex === 0 ? "active" : ""}`}
                  key={groupIndex}
                >
                  <div className="row g-4">
                    {carGroup.map((c, index) => (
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
                </div>
              ))}
            </div>

            <button
              className="position-absolute top-50 start-0 translate-middle-y btn btn-light rounded-circle shadow d-flex align-items-center justify-content-center"
              style={{ width: "40px", height: "40px" }}
              type="button"
              data-bs-target="#vehicleCarousel"
              data-bs-slide="prev"
            >
              <i className="fas fa-chevron-left"></i>
            </button>
            <button
              className="position-absolute top-50 end-0 translate-middle-y btn btn-light rounded-circle shadow d-flex align-items-center justify-content-center"
              style={{ width: "40px", height: "40px" }}
              type="button"
              data-bs-target="#vehicleCarousel"
              data-bs-slide="next"
            >
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>
        ) : (
          <div className="text-center fs-4 fw-bold text-danger">
            Hiện không có xe nào! Chúng tôi xin lỗi về sự bất tiện này{" "}
          </div>
        )}
      </div>
    </div>
  );
};

export default SimilarCars;