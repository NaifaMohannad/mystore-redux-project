// src/pages/AboutUs.jsx
import React from "react";
import banner3 from "../assets/banner3.jpg";

const AboutUs = () => {
  const teamMembers = [
    { name: "John Doe", role: "Founder & CEO", img: "https://randomuser.me/api/portraits/men/32.jpg" },
    { name: "Jane Smith", role: "Head of Marketing", img: "https://randomuser.me/api/portraits/women/44.jpg" },
    { name: "Mike Johnson", role: "Lead Developer", img: "https://randomuser.me/api/portraits/men/56.jpg" },
    { name: "Emily Brown", role: "Customer Support", img: "https://randomuser.me/api/portraits/women/65.jpg" },
  ];

  return (
    <div className="container page-content mt-5">

      {/* Page Heading */}
      <h2 className="mb-4 text-center">About Us</h2>

      {/* About Section */}
      <div className="row g-4 align-items-center mb-5">
        <div className="col-md-6">
          <img
            src={banner3}
            className="img-fluid rounded shadow"
          />
        </div>
        <div className="col-md-6">
          <h4>Our Story</h4>
          <p>
            Welcome to MyStore! We are passionate about providing the best products at the best prices. 
            Our mission is to make shopping simple, enjoyable, and reliable for every customer.
          </p>
          <p>
            We started as a small business and grew into a trusted online store serving customers worldwide. 
            Quality, convenience, and customer satisfaction are at the heart of everything we do.
          </p>
        </div>
      </div>

      {/* Team Section */}
      <div className="mt-5">
        <h4 className="mb-4 text-center">Meet Our Team</h4>
        <div className="row g-4">
          {teamMembers.map((member, idx) => (
            <div className="col-6 col-md-3" key={idx}>
              <div className="card shadow-sm text-center offer-card p-3">
                <img
                  src={member.img}
                  alt={member.name}
                  className="rounded-circle mb-3"
                  width="120"
                  height="120"
                />
                <h6>{member.name}</h6>
                <p className="text-muted">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mission Section */}
      <div className="mt-5 text-center">
        <h4>Our Mission</h4>
        <p>
          To deliver quality products, excellent service, and an amazing shopping experience
          that keeps our customers coming back.
        </p>
      </div>

    </div>
  );
};

export default AboutUs;