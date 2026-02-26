import React from "react";
import { useNavigate } from "react-router-dom";
import banner1 from "../assets/banner1.jpg";
import banner2 from "../assets/banner2.jpg";
import banner4 from "../assets/banner4.jpg";

const Carousel = () => {
  const navigate = useNavigate();

  const banners = [
    { image: banner1, title: "Big Sale!", description: "Up to 50% Off" },
    {
      image: banner2,
      title: "New Arrivals",
      description: "Check Latest Products",
    },
    { image: banner4, title: "Trending Now", description: "Hot Deals Inside" },
  ];

  return (
    <div className="carousel-container">
      <div
        id="carouselExample"
        className="carousel slide"
        data-bs-ride="carousel"
        data-bs-interval="2000"
      >
        <div className="carousel-inner">
          {banners.map((banner, index) => (
            <div
              key={index}
              className={`carousel-item ${index === 0 ? "active" : ""}`}
            >
              <img
                src={banner.image}
                className="d-block w-100 banner-img"
                alt={banner.title}
              />

              {/* Modern Overlay */}
              <div className="carousel-overlay-modern">
                <h2>{banner.title}</h2>
                <p>{banner.description}</p>
                <button
                  className="btn btn-warning btn-lg shop-btn"
                  onClick={() => navigate("/products")}
                >
                  Shop Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Carousel Controls */}
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon"></span>
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>
    </div>
  );
};

export default Carousel;
