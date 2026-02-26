import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../features/auth/authSlice";
import { loadCart } from "../features/cart/cartSlice";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (!username.trim()) {
      alert("Username is required");
      return;
    }

    if (password.length < 8) {
      alert("Password must be at least 8 characters long");
      return;
    }

    // Dispatch login
    dispatch(login({ username }));

    // Save current logged-in user for cart storage
    localStorage.setItem("currentUser", username);

    // Load cart for this user from localStorage
    dispatch(loadCart(username));

    // Redirect to home after login
    navigate("/");
  };

  return (
    <div className="container page-content mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          {/* Modern card wrapper */}
          <div className="card shadow-sm p-4" style={{ borderRadius: "12px", border: "none", backgroundColor: "#fff7e6" }}>
            <h3 className="mb-4 text-center" style={{ color: "#ff9900", fontWeight: "600" }}>Login</h3>
            <form onSubmit={handleSubmit}>
              {/* Username */}
              <div className="mb-3">
                <label className="form-label">Username or Email</label>
                <input
                  type="text"
                  className="form-control modern-input"
                  placeholder="Enter your username or email"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
                <small className="text-muted">
                  You can use your email or any username
                </small>
              </div>

              {/* Password */}
              <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control modern-input"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <small className="text-muted">
                  Password must be at least 8 characters
                </small>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="btn w-100"
                style={{
                  backgroundColor: "#ff9900",
                  border: "none",
                  color: "white",
                  fontWeight: "600",
                  padding: "10px 0",
                  borderRadius: "8px",
                  transition: "all 0.3s",
                }}
                onMouseEnter={(e) => (e.target.style.backgroundColor = "#e68a00")}
                onMouseLeave={(e) => (e.target.style.backgroundColor = "#ff9900")}
              >
                Login
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Modern input CSS */}
      <style>
        {`
          .modern-input {
            border-radius: 8px;
            border: 1px solid #ccc;
            transition: all 0.3s;
            padding: 10px;
          }

          .modern-input:focus {
            outline: none;
            border-color: #ff9900;
            box-shadow: 0 0 5px rgba(255, 153, 0, 0.5);
          }
        `}
      </style>
    </div>
  );
};

export default Login;