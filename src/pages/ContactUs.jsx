// src/pages/ContactUs.jsx
import React, { useState } from "react";
import { FaUser, FaEnvelope, FaComment, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill in all fields!");
      return;
    }
    console.log("Form Submitted:", formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="container my-5 page-content">
      <h2 className="mb-5 text-center">Contact Us</h2>

      {submitted && (
        <div className="alert alert-success text-center shadow-sm" role="alert">
          Your message has been sent successfully!
        </div>
      )}

      <div className="row">
        {/* Contact Info Panel */}
        <div className="col-lg-4 mb-4">
          <div className="card shadow-sm p-4 h-100 d-flex flex-column">
            <h5 className="mb-4 text-warning">Contact Info</h5>
            <p className="mb-2"><FaPhone className="me-2 text-warning" /> +1 234 567 890</p>
            <p className="mb-2"><FaEnvelope className="me-2 text-warning" /> support@mystore.com</p>
            <p className="mb-2"><FaMapMarkerAlt className="me-2 text-warning" /> 123 Main Street, City, Country</p>
            <p className="text-muted mb-3">We are happy to assist you! Reach out anytime.</p>

            {/* Google Map Embed */}
            <div className="mt-auto">
              <iframe
                title="Store Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0197733476376!2d-122.4194151846813!3d37.7749297797596!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c8c6b77b7%3A0x1b2c9a90b53d7e4!2sSan+Francisco%2C+CA%2C+USA!5e0!3m2!1sen!2sin!4v1696612345678!5m2!1sen!2sin"
                width="100%"
                height="200"
                style={{ border: 0, borderRadius: "8px" }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="col-lg-8">
          <div className="card shadow-sm p-4">
            <h5 className="mb-4 text-warning">Send Us a Message</h5>

            <form onSubmit={handleSubmit}>
              {/* Name */}
              <div className="input-group mb-3">
                <span className="input-group-text bg-warning text-white">
                  <FaUser />
                </span>
                <input
                  type="text"
                  className="form-control"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                />
              </div>

              {/* Email */}
              <div className="input-group mb-3">
                <span className="input-group-text bg-warning text-white">
                  <FaEnvelope />
                </span>
                <input
                  type="email"
                  className="form-control"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                />
              </div>

              {/* Message */}
              <div className="input-group mb-3">
                <span className="input-group-text bg-warning text-white">
                  <FaComment />
                </span>
                <textarea
                  className="form-control"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message"
                  rows="5"
                ></textarea>
              </div>

              {/* Submit Button */}
              <div className="d-grid">
                <button type="submit" className="btn btn-warning">
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;