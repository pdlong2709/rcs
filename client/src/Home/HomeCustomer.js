import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "@fortawesome/fontawesome-free/css/all.min.css";
import axios from "axios";
import NavigationBar from "../Component/NavigationBar";
import HeroSection from "../Component/HeroSection";
import BookingForm from "../Component/BookingForm";
import FeatureCard from "../Component/FeatureCard";
import VehicleCard from "../Component/VehicleCard";
import TestimonialCard from "../Component/TestimonialCard";
import BlogPostCard from "../Component/BlogPostCard";
import Footer from "../Component/Footer";
import { useParams } from "react-router-dom";

function HomeCustomer() {
  const { id } = useParams();
  const [cars, setCars] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:9999/cars")
      .then((res) => {
        setCars(res.data.data);
      })
      .catch((err) => console.log(err));

    axios
      .get("http://localhost:9999/feedbacks/threeLatest")
      .then((res) => setFeedbacks(res.data))
      .catch((err) => console.log(err));
  }, []);

  const chunkArray = (arr, size) => {
    return arr.reduce(
      (acc, _, i) => (i % size === 0 ? [...acc, arr.slice(i, i + size)] : acc),
      []
    );
  };

  return (
    <div className="home-page">
      {id ? (
        <NavigationBar primaryButtonLink="#footer" id={id} />
      ) : (
        <NavigationBar primaryButtonLink="#footer" />
      )}

      <HeroSection
        title="Thuê xe nhanh gọn và dễ dàng"
        description="Xe chất lượng cao với giá cả phải chăng. Đặt trực tuyến chỉ bằng vài cú nhấp chuột và tận hưởng chuyến đi của bạn với dịch vụ đáng tin cậy của chúng tôi."
        primaryButtonText="Thuê ngay"
        primaryButtonLink="#booking"
        secondaryButtonText="RENTAL CAR"
        secondaryButtonLink="https://www.youtube.com/watch?v=OyF_vLj0jpY"
        backgroundImage="url('https://auto365.vn/uploads/images/tin%20t%E1%BB%A9c/2024/T6/sieu-xe-dien-ferrari-dau-tien/sieu-xe-dien-ferrari-dau-tien-2.jpg')"
      />

      {/* Booking Form & Features */}
      <section
        id="booking"
        className="py-5 bg-light position-relative"
        style={{ zIndex: 1 }}
      >
        <div className="container">
          <div className="row g-0 rounded-3 overflow-hidden">
            <div className="col-lg-4 rounded-3">
              <img className="w-100" src="https://aozoom.com.vn/storage/uploads/content/images/Hinh-nen-sieu-xe-cho-ban-cai-lam-hinh-nen-dien-thoai.jpg"></img>
            </div>
            <div
              className="col-lg-8 d-flex align-items-center bg-white p-4 p-lg-5"
              style={{ height: "400px", overflowY: "auto", marginTop: "5rem" }}
            >
              <div className="w-100">
                <h3 className="h2 mb-4">
                  Cách tốt hơn để thuê chiếc xe hoàn hảo của bạn
                </h3>
                <div className="row g-4 mb-4">
                  <div className="col-md-4">
                    <FeatureCard
                      icon="fa-map-marker-alt"
                      title="Chọn địa điểm nhận xe"
                    />
                  </div>
                  <div className="col-md-4">
                    <FeatureCard
                      icon="fa-handshake"
                      title="Chọn giá tốt nhất"
                    />
                  </div>
                  <div className="col-md-4">
                    <FeatureCard icon="fa-car" title="Đặt xe của bạn" />
                  </div>
                </div>
                <a
                  href="/vehicles"
                  className="btn btn-outline-primary py-3 px-4"
                >
                  Xem tất cả các xe
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Vehicles */}
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <span className="text-uppercase text-primary fw-bold">
              Xe của chúng tôi
            </span>
            <h2 className="display-6 fw-bold">Các xe nổi bật</h2>
            <p className="lead mx-auto" style={{ maxWidth: "600px" }}>
              Hãy lựa chọn từ nhiều loại xe cao cấp của chúng tôi cho mọi nhu
              cầu và ngân sách.
            </p>
          </div>

          <div
            id="vehicleCarousel"
            className="carousel slide"
            data-bs-ride="carousel"
          >
            <div className="carousel-inner">
              {chunkArray(cars, 4).map((carGroup, groupIndex) => (
                <div
                  className={`carousel-item ${
                    groupIndex === 0 ? "active" : ""
                  }`}
                  key={groupIndex}
                >
                  <div className="row g-4">
                    {carGroup.map((c, index) => (
                      <div className="col-md-6 col-lg-3" key={index}>
                        <VehicleCard
                          id={id}
                          carId={c._id}
                          image={c.image?.url}
                          title={c.name}
                          address={c.address}
                          price={c.basePrice}
                          seat={c.seats}
                          transmission={c.transmission}
                          fuel={c.fuel}
                          discountPercent={10}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <button
              class="position-absolute top-50 start-0 translate-middle-y btn btn-light rounded-circle shadow d-flex align-items-center justify-content-center"
              style={{ width: "40px", height: "40px" }}
              type="button"
              data-bs-target="#vehicleCarousel"
              data-bs-slide="prev"
            >
              <i class="fas fa-chevron-left"></i>
            </button>
            <button
              class="position-absolute top-50 end-0 translate-middle-y btn btn-light rounded-circle shadow d-flex align-items-center justify-content-center"
              style={{ width: "40px", height: "40px" }}
              type="button"
              data-bs-target="#vehicleCarousel"
              data-bs-slide="next"
            >
              <i class="fas fa-chevron-right"></i>
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-lg-6">
              <img
                className="w-100"
                alt="about"
                src="https://autopro8.mediacdn.vn/134505113543774208/2024/1/2/8-1704166261607844053469.jpg"
              ></img>
            </div>
            <div className="col-lg-6">
              <span className="text-uppercase text-primary fw-bold">
                Về chúng tôi
              </span>
              <h2 className="display-6 fw-bold mb-4">
                Chào mừng đến với RentelCar
              </h2>
              <p className="lead">
                Đối tác đáng tin cậy của bạn về dịch vụ cho thuê xe cao cấp với
                chất lượng vượt trội và sự hài lòng của khách hàng.
              </p>
              <p>
                Được thành lập vào năm 2025, chúng tôi đã phát triển để trở
                thành một trong những dịch vụ cho thuê xe đáng tin cậy nhất cả
                nước. Sứ mệnh của chúng tôi là cung cấp những chiếc xe và dịch
                vụ đặc biệt để biến mọi hành trình trở nên đáng nhớ.
              </p>
              <p>
                Với hơn 50 địa điểm trên toàn quốc và đội xe hơn 1000 xe, chúng
                tôi cam kết mang đến trải nghiệm cho thuê tốt nhất với giá cả
                cạnh tranh và dịch vụ hỗ trợ khách hàng 24/7.
              </p>
              <a href="/" className="btn btn-primary px-4 py-3 mt-2">
                Đọc thêm
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <span className="text-uppercase text-primary fw-bold">
              Services
            </span>
            <h2 className="display-6 fw-bold">Our Services</h2>
            <p className="lead mx-auto" style={{ maxWidth: "600px" }}>
              Comprehensive car rental solutions tailored to your specific
              needs.
            </p>
          </div>
          <div className="row g-4">
            <div className="col-md-6 col-lg-3">
              <div className="card h-100 border-0 shadow-sm text-center p-4">
                <div className="icon-box bg-light-primary text-primary rounded-circle mx-auto mb-3">
                  <i className="fas fa-car fs-4"></i>
                </div>
                <h4 className="h5 mb-3">Wedding Services</h4>
                <p>
                  Luxury vehicles for your special day with professional drivers
                  and decoration options.
                </p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="card h-100 border-0 shadow-sm text-center p-4">
                <div className="icon-box bg-light-primary text-primary rounded-circle mx-auto mb-3">
                  <i className="fas fa-city fs-4"></i>
                </div>
                <h4 className="h5 mb-3">City Transfer</h4>
                <p>
                  Comfortable and efficient transportation within the city for
                  business or leisure.
                </p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="card h-100 border-0 shadow-sm text-center p-4">
                <div className="icon-box bg-light-primary text-primary rounded-circle mx-auto mb-3">
                  <i className="fas fa-plane-departure fs-4"></i>
                </div>
                <h4 className="h5 mb-3">Airport Transfer</h4>
                <p>
                  Punctual airport pickups and drop-offs with flight tracking
                  and meet-and-greet service.
                </p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="card h-100 border-0 shadow-sm text-center p-4">
                <div className="icon-box bg-light-primary text-primary rounded-circle mx-auto mb-3">
                  <i className="fas fa-map-marked-alt fs-4"></i>
                </div>
                <h4 className="h5 mb-3">City Tours</h4>
                <p>
                  Explore the city with our guided tours and knowledgeable local
                  drivers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      {/* Testimonials */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <span className="text-uppercase text-primary fw-bold">
              Bài viết
            </span>
            <h2 className="display-6 fw-bold">Khách hàng vui vẻ</h2>
            <p className="lead mx-auto" style={{ maxWidth: "600px" }}>
              Đừng chỉ tin vào lời chúng tôi nói - hãy lắng nghe những gì khách
              hàng của chúng tôi nói.
            </p>
          </div>
          <div className="row g-4">
            {feedbacks.map((f) => (
              <div className="col-md-4">
                <TestimonialCard
                  image={f.user?.avatar}
                  name={f.user?.name}
                  position={f.user?.national}
                  rating={f.rating}
                  comment={f.content}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      {/* <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <span className="text-uppercase text-primary fw-bold">Blog</span>
            <h2 className="display-6 fw-bold">Các bản tin mới nhất</h2>
            <p className="lead mx-auto" style={{ maxWidth: "600px" }}>
              Cập nhật tin tức mới nhất và mẹo du lịch của chúng tôi.
            </p>
          </div>
          <div className="row g-4">
            <div className="col-md-4">
              <BlogPostCard
                image="images/image_1.jpg"
                date="Oct 29, 2023"
                comments="3"
                title="Why Car Rental is Key for Business Travel"
                excerpt="Discover how renting a car can enhance your business trips and improve productivity."
              />
            </div>
            <div className="col-md-4">
              <BlogPostCard
                image="images/image_2.jpg"
                date="Nov 15, 2023"
                comments="5"
                title="Top 5 Road Trip Destinations This Winter"
                excerpt="Explore our picks for the best winter road trip destinations and what to pack."
              />
            </div>
            <div className="col-md-4">
              <BlogPostCard
                image="images/image_3.jpg"
                date="Dec 2, 2023"
                comments="2"
                title="How to Choose the Perfect Rental Car"
                excerpt="A guide to selecting the right vehicle based on your needs and budget."
              />
            </div>
          </div>
        </div>
      </section> */}

      {/* Stats */}
      {/* <section className="py-5 bg-primary text-white">
        <div className="container">
          <div className="row g-4 text-center">
            <div className="col-6 col-md-3">
              <h2 className="display-4 fw-bold">60+</h2>
              <p className="mb-0">Nhân viên</p>
            </div>
            <div className="col-6 col-md-3">
              <h2 className="display-4 fw-bold">1,090+</h2>
              <p className="mb-0">Ô tô</p>
            </div>
            <div className="col-6 col-md-3">
              <h2 className="display-4 fw-bold">2,590+</h2>
              <p className="mb-0">Khách hàng</p>
            </div>
            <div className="col-6 col-md-3">
              <h2 className="display-4 fw-bold">67+</h2>
              <p className="mb-0">Thương hiệu</p>
            </div>
          </div>
        </div>
      </section> */}

      <section id="footer">
        <Footer />
      </section>
    </div>
  );
}

export default HomeCustomer;
