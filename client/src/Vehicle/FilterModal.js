import React from "react";

const FilterModal = ({ title, icon, children, onClose, onSubmit }) => {
  return (
    <>
      <div className="modal-backdrop show"></div>
      <div className="modal show d-block" tabIndex="-1">
        <div className="modal-dialog mt-5">
          <div className="modal-content border-0 shadow-lg rounded-3">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onSubmit();
              }}
            >
              <div className="modal-header bg-success text-white">
                <h5 className="modal-title">
                  <i className={`${icon} me-2`}></i>
                  {title}
                </h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={onClose}
                ></button>
              </div>
              <div className="modal-body">{children}</div>
              <div className="modal-footer">
                <button
                  className="btn btn-outline-secondary"
                  type="button"
                  onClick={onClose}
                >
                  Close
                </button>
                <button className="btn btn-success" type="submit">
                  Apply
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default FilterModal;