import React from "react";

const LocationModal = ({
  showModal,
  setShowModal,
  searchInput,
  setSearchInput,
  searchResults,
  setSelectedAddress,
  selectedAddress,
  getCurrentLocation,
  handleSearch,
  setPickupLocation,
}) => {
  return (
    <div
      className="modal fade show d-block"
      tabIndex="-1"
      style={{
        backgroundColor: "rgba(0,0,0,0.5)",
        zIndex: "1050 !important",
      }}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Địa điểm giao nhận xe</h5>
            <button
              type="button"
              className="btn-close"
              onClick={() => setShowModal(false)}
            ></button>
          </div>
          <div className="modal-body">
            <div className="input-group mb-3">
              <span className="input-group-text bg-white">
                <i className="fas fa-map-marker-alt text-success"></i>
              </span>
              <input
                type="text"
                className="form-control"
                placeholder="Tìm và chọn địa điểm"
                value={searchInput}
                onChange={(e) => {
                  setSearchInput(e.target.value);
                  handleSearch();
                }}
              />
            </div>

            {searchResults.map((result, idx) => (
              <div
                key={idx}
                className={`p-2 border rounded mb-2 ${
                  selectedAddress === result.fullAddress
                    ? "bg-light border-success"
                    : ""
                }`}
                style={{ cursor: "pointer" }}
                onClick={() => setSelectedAddress(result.fullAddress)}
              >
                <i className="fas fa-map-pin me-2 text-primary"></i>
                {result.fullAddress}
              </div>
            ))}

            <button
              className="btn btn-outline-secondary w-100 mt-3"
              onClick={getCurrentLocation}
            >
              <i className="fas fa-crosshairs me-2"></i>Địa điểm hiện tại
            </button>
          </div>

          <div className="modal-footer border-0">
            <button
              className="btn btn-success w-100"
              onClick={() => {
                setPickupLocation("deliver");
                setShowModal(false);
              }}
            >
              XÁC NHẬN
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationModal;