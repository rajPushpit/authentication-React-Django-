import React from "react";
import { Link } from "react-router-dom";
const Home = () => {
  return (
    <div className="container-fluid min-vh-100 d-flex align-items-center bg-light">
      <div className="container">
        <div className="row align-items-center">

          {/* Left Section */}
          <div className="col-lg-6 text-center text-lg-start">
            <h1 className="display-4 fw-bold text-primary mb-3">
              🔐 AuthSystem
            </h1>

            <p className="lead text-secondary mb-4">
              A secure authentication platform built with React.js and Django
              REST Framework featuring JWT authentication, user registration,
              login, and protected routes.
            </p>

            <div className="d-flex gap-3 justify-content-center justify-content-lg-start">
              <Link to="/register" className="btn btn-primary btn-lg">
                Get Started
              </Link>

              <Link to="/login" className="btn btn-outline-primary btn-lg">
                Login
              </Link>
            </div>
          </div>

          {/* Right Section */}
          <div className="col-lg-6 text-center mt-5 mt-lg-0">
            <div className="card shadow-lg border-0 p-5">
              <h3 className="fw-bold text-primary mb-4">
                Features
              </h3>

              <ul className="list-group list-group-flush text-start">
                <li className="list-group-item">
                  ✅ User Registration
                </li>
                <li className="list-group-item">
                  ✅ Secure Login with JWT
                </li>
                <li className="list-group-item">
                  ✅ Protected Routes
                </li>
                <li className="list-group-item">
                  ✅ Token Refresh Support
                </li>
                <li className="list-group-item">
                  ✅ Django REST Framework Backend
                </li>
                <li className="list-group-item">
                  ✅ React Frontend
                </li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Home;