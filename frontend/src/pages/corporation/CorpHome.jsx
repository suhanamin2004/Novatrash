import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import AdminHeader from "./corpHeader";
import "../css/AdminDashboard.css";

export default function AdminDashboard({ user = 0, post = 0, product = 0 }) {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path ? "nav-item active" : "nav-item";

  return (
    <>
    <AdminHeader />
    
    <div className="admin-viewport">
      <div className="mesh-gradient"></div>

      {/* MODERN GLASS HEADER */}
      

      <main className="dashboard-content">
       

        {/* STATS SECTION */}
        <section className="main-panel">
          <header className="panel-welcome">
            <h2>Welcome back, <span className="gradient-text">Administrator</span></h2>
           
          </header>
       {/*
          <div className="stats-grid">
            <div className="stat-card" onClick={() => navigate("/corporation/dashboard")}>
              <div className="stat-icon blue"><i className="fa fa-database"></i></div>
              <div className="stat-info">
                <h4>{user}</h4>
                <p>Active Bins</p>
              </div>
              <div className="stat-arrow">→</div>
            </div>

            <div className="stat-card" onClick={() => navigate("/corporation/verify")}>
              <div className="stat-icon green"><i className="fa fa-users"></i></div>
              <div className="stat-info">
                <h4>{post}</h4>
                <p>Pending Approvals</p>
              </div>
              <div className="stat-arrow">→</div>
            </div>

            <div className="stat-card" onClick={() => navigate("/corporation/install")}>
              <div className="stat-icon purple"><i className="fa fa-rocket"></i></div>
              <div className="stat-info">
                <h4>{product}</h4>
                <p>New Deployments</p>
              </div>
              <div className="stat-arrow">→</div>
            </div>
          </div>
          
          Quick Action Area */}
          <div className="quick-footer">
            <p>System Status: <span>● Online</span></p>
            <p>Last Sync: Just now</p>
          </div>
        </section>
      </main>
    </div>
    </>
  );
}