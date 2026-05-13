import React from "react";

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-5">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4">
            <h3 className="h4 text-primary mb-4">
              <span className="fw-bold">Rental</span>
              <span className="text-white">Car</span>
            </h3>
            <p className="text-muted">
              Providing premium car rental services with exceptional customer
              care since 2010.
            </p>
            <div className="social-icons mt-4">
              <a href="/" className="text-white me-3">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="/" className="text-white me-3">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="/" className="text-white me-3">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="/" className="text-white">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>
          <div className="col-lg-2 col-md-4">
            <h4 className="h5 mb-4">Information</h4>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="/" className="text-white text-decoration-none">
                  About Us
                </a>
              </li>
              <li className="mb-2">
                <a href="/" className="text-white text-decoration-none">
                  Services
                </a>
              </li>
              <li className="mb-2">
                <a href="/" className="text-white text-decoration-none">
                  Terms & Conditions
                </a>
              </li>
              <li className="mb-2">
                <a href="/" className="text-white text-decoration-none">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
          <div className="col-lg-2 col-md-4">
            <h4 className="h5 mb-4">Support</h4>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="/" className="text-white text-decoration-none">
                  FAQ
                </a>
              </li>
              <li className="mb-2">
                <a href="/" className="text-white text-decoration-none">
                  Payment Options
                </a>
              </li>
              <li className="mb-2">
                <a href="/" className="text-white text-decoration-none">
                  Booking Tips
                </a>
              </li>
              <li className="mb-2">
                <a href="/" className="text-white text-decoration-none">
                  How It Works
                </a>
              </li>
            </ul>
          </div>
          <div className="col-lg-4 col-md-4">
            <h4 className="h5 mb-4">Contact Us</h4>
            <ul className="list-unstyled text-white">
              <li className="mb-2">
                <i className="fas fa-map-marker-alt me-2"></i>{" "}
                <span>
                  Khu Công nghệ cao Hòa Lạc – Km29 Đại lộ Thăng Long, H. Thạch
                  Thất, TP. Hà Nội
                </span>
              </li>
              <li className="mb-2">
                <i className="fas fa-phone-alt me-2"></i> (024) 7300 5588
              </li>
              <li className="mb-2">
                <i className="fas fa-envelope me-2"></i> info@carrental.com
              </li>
            </ul>
          </div>
        </div>
        <hr className="my-4 bg-secondary" />
        <div className="text-center text-muted">
          <p className="mb-0 text-white">
            &copy; {new Date().getFullYear()} RentalCar. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
