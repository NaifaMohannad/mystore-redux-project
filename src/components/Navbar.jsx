
import React, { useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../features/auth/authSlice";
import { Collapse } from "bootstrap/dist/js/bootstrap.bundle.min.js";

const Navbar = () => {
  const location = useLocation();
  const dispatch = useDispatch();

  // Get cart items from Redux store
  const cartItems = useSelector((state) => state.cart.items);
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  // Get auth state
  const auth = useSelector((state) => state.auth);
  const isLoggedIn = !!auth.token;

  const handleLogout = () => {
    dispatch(logout());
    // Close hamburger on logout
    const navbarCollapse = document.getElementById("navbarNav");
    if (navbarCollapse && navbarCollapse.classList.contains("show")) {
      const bsCollapse = new Collapse(navbarCollapse, { toggle: false });
      bsCollapse.hide();
    }
  };

  const isHome = location.pathname === "/";

  // Close hamburger automatically on any navigation
  useEffect(() => {
    const navbarCollapse = document.getElementById("navbarNav");
    if (navbarCollapse && navbarCollapse.classList.contains("show")) {
      const bsCollapse = new Collapse(navbarCollapse, { toggle: false });
      bsCollapse.hide();
    }
  }, [location]);

  return (
    <nav
      className={`navbar navbar-expand-lg navbar-dark navbar-custom ${
        isHome ? "navbar-transparent" : "navbar-solid"
      }`}
    >
      <div className="container position-relative">

        {/* Logo */}
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="35"
            height="35"
            fill="none"
            stroke="#ff9900"
            strokeWidth="2"
            viewBox="0 0 16 16"
          >
            <path
              d="M0 1h1l1 9h12l1-7H4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="5" cy="13" r="1" fill="#ff9900" />
            <circle cx="11" cy="13" r="1" fill="#ff9900" />
          </svg>
          <span className="navbar-logo-text ms-2">MyStore</span>
        </Link>

        {/* Mobile Greeting & Login button above cart */}
        <div className="d-lg-none me-2 mobile-login-wrapper">
          {isLoggedIn ? (
            <span className="text-warning me-2 small">Hi, {auth.user || "User"}</span>
          ) : (
            <Link
              to="/login"
              className="login-mobile btn btn-sm btn-login-mobile"
            >
              Login
            </Link>
          )}
        </div>

        {/* Mobile Cart */}
        <Link to="/cart" className="cart-mobile d-lg-none position-relative me-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="25"
            height="25"
            fill="white"
            viewBox="0 0 16 16"
          >
            <path d="M8 1a2 2 0 0 0-2 2v1H2v11h12V4h-4V3a2 2 0 0 0-2-2zM5 3V2a3 3 0 0 1 6 0v1H5z" />
          </svg>
          {cartCount > 0 && (
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
              {cartCount}
            </span>
          )}
        </Link>

        {/* Hamburger */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Links */}
        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center">

            <li className="nav-item">
              <NavLink className="nav-link" to="/" onClick={() => {}}>
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/products" onClick={() => {}}>
                Products
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/about" onClick={() => {}}>
                About Us
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/contact" onClick={() => {}}>
                Contact Us
              </NavLink>
            </li>

            {/* Mobile Logout inside Hamburger */}
            {isLoggedIn && (
              <li className="nav-item d-lg-none mt-2">
                <button
                  className="btn btn-warning btn-sm w-100"
                  onClick={handleLogout}
                >
                  Logout ({auth.user || "User"})
                </button>
              </li>
            )}

            {/* Desktop Login / Logout */}
            <li className="nav-item d-none d-lg-block ms-3">
              {isLoggedIn ? (
                <button className="btn-login-desktop btn-sm" onClick={handleLogout}>
                  Logout ({auth.user || "User"})
                </button>
              ) : (
                <Link to="/login" className="btn btn-login-desktop btn-sm">Login</Link>
              )}
            </li>

            {/* Desktop Cart */}
            <li className="nav-item cart-desktop ms-3 position-relative">
              <Link to="/cart" className="nav-link">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="25"
                  height="25"
                  fill="white"
                  viewBox="0 0 16 16"
                >
                  <path d="M8 1a2 2 0 0 0-2 2v1H2v11h12V4h-4V3a2 2 0 0 0-2-2zM5 3V2a3 3 0 0 1 6 0v1H5z" />
                </svg>
                {cartCount > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                    {cartCount}
                  </span>
                )}
              </Link>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;