import React from "react";

const FilterButton = ({ 
  icon, 
  label, 
  count, 
  isActive, 
  onClick 
}) => {
  return (
    <button
      className={`btn ${
        isActive ? "btn-success" : "btn-outline-success"
      } rounded-pill px-3 d-flex align-items-center gap-2`}
      onClick={onClick}
    >
      <i className={icon}></i>
      <span>
        {label} {count > 0 && `(${count})`}
      </span>
    </button>
  );
};

export default FilterButton;