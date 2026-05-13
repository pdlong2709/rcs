import React from "react";

const BookingForm = () => {
  return (
    <div className="p-4 p-lg-5 text-white rounded-3" style={{backgroundColor: '#1089FF'}}>
      <h2 className="h3 mb-4">Đặt lịch thuê ngay</h2>
      <form className="booking-form">
        <div className="mb-3">
          <label htmlFor="pickupLocation" className="form-label">
            Địa điểm nhận xe
          </label>
          <input
            type="text"
            className="form-control"
            id="pickupLocation"
            placeholder="City, Airport, Station, etc"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="dropoffLocation" className="form-label">
            Đại điểm trả xe
          </label>
          <input
            type="text"
            className="form-control"
            id="dropoffLocation"
            placeholder="City, Airport, Station, etc"
          />
        </div>
        <div className="row g-2 mb-3">
          <div className="col-md-6">
            <label htmlFor="pickupDate" className="form-label">
              Ngày nhận xe
            </label>
            <input type="date" className="form-control" id="pickupDate" />
          </div>
          <div className="col-md-6">
            <label htmlFor="dropoffDate" className="form-label">
              Ngày trả xe
            </label>
            <input type="date" className="form-control" id="dropoffDate" />
          </div>
        </div>
        <div className="mb-4">
          <label htmlFor="pickupTime" className="form-label">
            Thời gian nhận xe
          </label>
          <input type="time" className="form-control" id="pickupTime" />
        </div>
        <button type="submit" className="btn w-100 py-3 text-white" style={{backgroundColor: '#01D28E'}}>
          Thuê xe ngay
        </button>
      </form>
    </div>
  );
};

export default BookingForm;