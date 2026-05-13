import React, { useState } from "react";

const CarImageGallery = ({ images, activeImage, setActiveImage }) => {
  return (
    <div className="card border-0 shadow-sm rounded-3 overflow-hidden">
      <div className="card-body p-3">
        <div className="ratio ratio-16x9 bg-light mb-3 rounded-3 overflow-hidden">
          <img
            src={images[activeImage]}
            className="img-fluid w-100 h-100 object-fit-cover"
            alt="Car"
          />
        </div>

        <div className="d-flex gap-2">
          {images.map((img, index) => (
            <button
              key={index}
              className={`btn p-0 border-2 ${
                activeImage === index ? "border-primary" : "border-light"
              } rounded-2 overflow-hidden`}
              onClick={() => setActiveImage(index)}
              style={{ width: "80px", height: "60px" }}
            >
              <img
                src={img}
                alt={`Thumbnail ${index + 1}`}
                className="w-100 h-100 object-fit-cover"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CarImageGallery;