import React from "react";

const ActiveFilterTags = ({ 
  filters, 
  onRemove 
}) => {
  if (!filters || filters.length === 0) return null;

  return (
    <div className="px-3 mb-3">
      <div className="d-flex flex-wrap gap-2">
        {filters.map(({ type, value, displayValue }) => (
          <span key={`${type}-${value}`} className="badge bg-success">
            {displayValue}{" "}
            <button
              onClick={() => onRemove(type, value)}
              className="btn-close btn-close-white btn-sm ms-1"
              style={{ fontSize: "0.5rem" }}
            ></button>
          </span>
        ))}
      </div>
    </div>
  );
};

export default ActiveFilterTags;