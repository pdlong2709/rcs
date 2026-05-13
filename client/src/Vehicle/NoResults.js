import React from "react";

const NoResults = ({ onReset }) => {
  return (
    <div className="text-center py-5">
      <h4>No cars found matching your filters</h4>
      <button
        className="btn btn-success mt-3"
        onClick={onReset}
      >
        Reset Filters
      </button>
    </div>
  );
};

export default NoResults;