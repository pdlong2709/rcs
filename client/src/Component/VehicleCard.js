import React from "react";
import { useNavigate } from "react-router-dom";

const VehicleCard = ({
  id,
  carId,
  image,
  title,
  address,
  price,
  seat,
  transmission,
  fuel,
  discountPercent,
}) => {
  const navigate = useNavigate();
  function handleDetail(id, carId) {
    if (!id) {
      navigate(`/vehicles/carDetail/${carId}`);
      return;
    }
    navigate(`/vehicles/${id}/carDetail/${carId}`);
  }

  return (
    <div
      className="card border rounded shadow-sm overflow-hidden position-relative"
      style={{ cursor: "pointer" }}
      onClick={() => handleDetail(id, carId)}
    >
      {discountPercent && (
        <span
          className="position-absolute top-0 end-0 m-2 badge bg-danger"
          style={{ zIndex: 1 }}
        >
          Giảm giá {discountPercent}%
        </span>
      )}

      <div style={{ height: "180px", overflow: "hidden" }}>
        <img
          src={image}
          alt={title}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>

      <div className="p-3">
        <h6 className="fw-bold text-uppercase mb-1">{title}</h6>
        <p
          className="text-muted mb-2 text-truncate"
          title={address}
          style={{ fontSize: "0.9rem" }}
        >
          {address}
        </p>

        <div className="mb-1" style={{ fontSize: "0.9rem" }}>
          <del className="text-muted me-1">{price / 1000}K</del>
          <span className="text-success fw-bold">
            {price / 1000 - ((price / 1000) * discountPercent) / 100}K/4 giờ
          </span>
        </div>

        <div className="mb-3" style={{ fontSize: "0.9rem" }}>
          <del className="text-muted me-1">{(price / 1000) * 5}K</del>
          <span className="text-dark fw-bold">
            {(price / 1000) * 5 - ((price / 1000) * 5 * discountPercent) / 100}
            K/24 giờ
          </span>
        </div>

        <div
          className="d-flex justify-content-between text-muted"
          style={{ fontSize: "0.85rem" }}
        >
          <div>
            <i className="fas fa-users me-1"></i>
            {seat} chỗ
          </div>
          <div>
            <i className="fas fa-cogs me-1"></i>
            {transmission}
          </div>
          <div>
            <i className="fas fa-gas-pump me-1"></i>
            {fuel}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleCard;
