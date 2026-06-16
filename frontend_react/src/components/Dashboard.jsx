import React from "react";


const Dashboard = () => {
  

  const username = localStorage.getItem("username") || "User";

  

  return (
    <div
      className="min-vh-100"
      style={{
        background:
          "linear-gradient(135deg, #020617 0%, #0f172a 40%, #1e293b 100%)",
      }}
    >
      {/* Navbar */}
      <nav className="navbar navbar-dark bg-dark shadow-sm">
        <div className="container">
          <span className="navbar-brand fw-bold">
            🔐 AuthSystem Dashboard
          </span>

          
        </div>
      </nav>

      {/* Main Content */}
      <div className="container py-5">
        <div className="row g-4">

          {/* Welcome Card */}
          <div className="col-12">
            <div className="card border-0 shadow-lg">
              <div className="card-body p-4">
                <h2 className="fw-bold text-primary">
                  Welcome, {username} 👋
                </h2>

                <p className="text-muted mb-0">
                  You have successfully logged into the Authentication System.
                </p>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="col-md-4">
            <div className="card border-0 shadow h-100">
              <div className="card-body text-center">
                <h1>👤</h1>
                <h5>User Profile</h5>
                <p className="text-muted">
                  Manage your account information.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card border-0 shadow h-100">
              <div className="card-body text-center">
                <h1>🔒</h1>
                <h5>Security</h5>
                <p className="text-muted">
                  JWT protected authentication system.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card border-0 shadow h-100">
              <div className="card-body text-center">
                <h1>⚙️</h1>
                <h5>Settings</h5>
                <p className="text-muted">
                  Update account preferences.
                </p>
              </div>
            </div>
          </div>

          {/* Activity Section */}
          <div className="col-12">
            <div className="card border-0 shadow-lg">
              <div className="card-body">
                <h4 className="mb-3">Recent Activity</h4>

                <ul className="list-group">
                  <li className="list-group-item">
                    ✅ Successfully logged in
                  </li>

                  <li className="list-group-item">
                    🔐 JWT Token generated
                  </li>

                  <li className="list-group-item">
                    🚀 Access granted to protected dashboard
                  </li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;