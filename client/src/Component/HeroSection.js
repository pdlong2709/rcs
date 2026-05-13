import React from "react";

const HeroSection = ({ 
  title, 
  description, 
  primaryButtonText, 
  primaryButtonLink, 
  secondaryButtonText, 
  secondaryButtonLink,
  backgroundImage
}) => {
  return (
    <header 
      className="hero-section position-relative"
      style={{
        backgroundImage: backgroundImage,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }}
    >
      <div 
        className="hero-overlay"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0, 0, 0, 0.5)" 
        }}
      ></div>
      <div className="container position-relative text-white">
        <div className="row min-vh-100 align-items-center justify-content-center text-center py-5">
          <div className="col-lg-8">
            <h1 className="display-4 fw-bold mb-4">{title}</h1>
            <p className="lead mb-5">{description}</p>
            <div className="d-flex justify-content-center align-items-center">
              <a href={primaryButtonLink} className="btn btn-primary btn-lg px-4 me-3">
                {primaryButtonText}
              </a>
              <a
                href={secondaryButtonLink}
                className="d-flex align-items-center text-white popup-vimeo"
              >
                <span 
                  className="btn-play d-flex align-items-center justify-content-center me-3"
                  style={{
                    width: "50px",
                    height: "50px",
                    backgroundColor: "rgba(255, 255, 255, 0.2)",
                    borderRadius: "50%",
                    transition: "all 0.3s ease"
                  }}
                >
                  <i className="fas fa-play"></i>
                </span>
                <span>{secondaryButtonText}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default HeroSection;