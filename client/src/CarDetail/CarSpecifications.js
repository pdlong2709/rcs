import React from "react";

const CarSpecifications = ({ car }) => {
  return (
    <div className="card border-0 shadow-sm rounded-3 mt-4">
      <div className="card-body p-4">
        <h3 className="fw-bold mb-4 text-dark">{car.name}</h3>

        <div className="row g-3 mb-4">
          <div className="col-6 col-md-3">
            <div className="p-3 bg-light rounded-3 text-center h-100">
              <i className="fas fa-users fa-xl text-primary mb-2"></i>
              <div className="fw-bold">{car.seats} chỗ</div>
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="p-3 bg-light rounded-3 text-center h-100">
              <i className="fas fa-cogs fa-xl text-primary mb-2"></i>
              <div className="fw-bold">{car.transmission}</div>
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="p-3 bg-light rounded-3 text-center h-100">
              <i className="fas fa-gas-pump fa-xl text-primary mb-2"></i>
              <div className="fw-bold">{car.fuel}</div>
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="p-3 bg-light rounded-3 text-center h-100">
              <i className="fas fa-tachometer-alt fa-xl text-primary mb-2"></i>
              <div className="fw-bold">{car.fuelConsumption}</div>
            </div>
          </div>
        </div>

        <div className="mb-4">
          <h5 className="fw-bold mb-3 text-dark">Mô tả</h5>
          <p className="text-muted mb-0">
            {car.description ||
              "This premium vehicle offers exceptional comfort and performance. Featuring the latest technology and safety features, it's perfect for both city driving and long trips."}
          </p>
        </div>

        {Array.isArray(car.additionsFunctions) && (
          <div className="row">
            <div className="col-md-6">
              {car.additionsFunctions
                .slice(0, Math.ceil(car.additionsFunctions.length / 2))
                .map((af, index) => (
                  <div
                    className="d-flex align-items-center mb-3"
                    key={`af1-${index}`}
                  >
                    <i className="fas fa-check-circle text-success me-2"></i>
                    <span>{af}</span>
                  </div>
                ))}
            </div>
            <div className="col-md-6">
              {car.additionsFunctions
                .slice(Math.ceil(car.additionsFunctions.length / 2))
                .map((af, index) => (
                  <div
                    className="d-flex align-items-center mb-3"
                    key={`af2-${index}`}
                  >
                    <i className="fas fa-check-circle text-success me-2"></i>
                    <span>{af}</span>
                  </div>
                ))}
            </div>
          </div>
        )}

        <div>
          <h5 className="fw-bold mb-3 text-dark">Điều khoản thuê xe</h5>
          <div className="alert alert-light border rounded-3">
            <ul className="mb-0 ps-3">
              <li className="mb-2">
                <i className="fas fa-gas-pump text-primary me-2"></i>
                Trả xe với bình xăng đầy
              </li>
              <li className="mb-2">
                <i className="fas fa-smoking-ban text-primary me-2"></i>
                Không hút thuốc trong xe
              </li>
              <li className="mb-2">
                <i className="fas fa-map-marked-alt text-primary me-2"></i>
                Chỉ sử dụng trong khu vực được phép
              </li>
              <li className="mb-2">
                <i className="fas fa-id-card text-primary me-2"></i>
                Yêu cầu có bằng lái xe hợp lệ
              </li>
              <li>
                <i className="fas fa-credit-card text-primary me-2"></i>
                Có thể yêu cầu đặt cọc
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarSpecifications;