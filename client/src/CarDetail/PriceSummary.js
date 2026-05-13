import React from "react";

const PriceSummary = ({
  quantity,
  priceOption,
  car,
  totalPrice,
  formatPrice,
  startDate,
  endDate,
}) => {
  const rentalHours =
    startDate && endDate
      ? (new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60)
      : 0;

  const getPriceBreakdown = () => {
    if (priceOption === "4h") {
      const baseHours = Math.min(4, rentalHours);
      const extraHours = Math.max(0, rentalHours - 4);
      const basePrice = car.basePrice * quantity;
      const extraPrice = (car.basePrice / 4) * extraHours * quantity * 0.1;

      return (
        <>
          <div className="d-flex justify-content-between mb-2">
            <span className="text-muted">
              Giá thuê ({baseHours}h đầu × {quantity} xe)
            </span>
            <span className="fw-medium">{formatPrice(basePrice)}</span>
          </div>
          {extraHours > 0 && (
            <div className="d-flex justify-content-between mb-2">
              <span className="text-muted">
                Thêm {extraHours}h × {quantity} xe
              </span>
              <span className="fw-medium">{formatPrice(extraPrice)}</span>
            </div>
          )}
        </>
      );
    } else {
      const fullDays = Math.floor(rentalHours / 24);
      const extraHours = rentalHours % 24;
      const dailyRate = car.basePrice * 6;
      const fullDaysPrice = dailyRate * fullDays * quantity;
      const extraHoursPrice = extraHours > 0 
        ? (car.basePrice / 4) * extraHours * quantity * 0.1 
        : 0;

      return (
        <>
          <div className="d-flex justify-content-between mb-2">
            <span className="text-muted">
              Giá thuê ({fullDays} ngày × {quantity} xe)
            </span>
            <span className="fw-medium">{formatPrice(fullDaysPrice)}</span>
          </div>
          {extraHours > 0 && (
            <div className="d-flex justify-content-between mb-2">
              <span className="text-muted">
                Thêm {extraHours}h × {quantity} xe
              </span>
              <span className="fw-medium">{formatPrice(extraHoursPrice)}</span>
            </div>
          )}
        </>
      );
    }
  };

  return (
    <div className="border-top pt-3 mb-4">
      <h5 className="fw-bold mb-3">Tổng giá thuê</h5>
      {getPriceBreakdown()}
      <div className="d-flex justify-content-between fw-bold fs-5 mt-3 pt-2 border-top">
        <span>Tổng tiền</span>
        <span className="text-primary">{formatPrice(totalPrice)}</span>
      </div>
      {rentalHours > 0 && (
        <div className="small text-muted mt-2">
          <i className="fas fa-info-circle me-1"></i>
          {priceOption === "4h" ? (
            <>
              Giá thuê: {formatPrice(car.basePrice)}/4h đầu, {formatPrice((car.basePrice / 4) * 0.1)}/h sau
            </>
          ) : (
            <>
              Giá thuê: {formatPrice(car.basePrice * 6)}/ngày đầu, {formatPrice(car.basePrice * 3)}/ngày sau
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default PriceSummary;