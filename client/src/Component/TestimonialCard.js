import React from "react";

const TestimonialCard = ({ image, name, position, rating, comment }) => {
  return (
    <div className="card h-100 border-0 shadow-sm p-4">
      <div className="d-flex align-items-center mb-3">
        <img
          src={image}
          className="rounded-circle me-3"
          width="60"
          height="60"
          alt={name}
        />
        <div>
          <h5 className="mb-0">{name}</h5>
          <small className="text-muted">{position}</small>
        </div>
      </div>
      <p className="mb-0">"{comment}"</p>
      <div className="mt-3 text-warning">
        {[...Array(rating)].map((_, i) => (
          <i key={i} className="fas fa-star"></i>
        ))}
      </div>
    </div>
  );
};

export default TestimonialCard;