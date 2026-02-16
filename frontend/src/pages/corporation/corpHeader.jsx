import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../css/AdminHeader.css";

export default function AdminHeader() {
  const navigate = useNavigate();
  const location = useLocation();

  // Helper to check which path is active
  const isActive = (path) => location.pathname === path ? "nav-item active" : "nav-item";

  return (
    <nav className="glass-header">
      {/* LEFT: LOGO SECTION */}
      <div className="header-left" onClick={() => navigate("/corporation/home")}>
        <img src="/NovaTrash1.png" alt="Logo" className="nav-logo" />
        <span className="brand-name">Nova<span className="accent-text">Trash</span></span>
      </div>
      
      {/* CENTER: 4 NAVIGATION LINKS */}
      <div className="header-center">
        <button className={isActive("/corporation/home")} onClick={() => navigate("/corporation/home")}>
          <i className="fa fa-home"></i> Home
        </button>
        <button className={isActive("/corporation/dashboard")} onClick={() => navigate("/corporation/dashboard")}>
          <i className="fa fa-trash"></i> Bin Details
        </button>
        <button className={isActive("/corporation/verify")} onClick={() => navigate("/corporation/verify")}>
          <i className="fa fa-check-circle"></i> Verification
        </button>
        <button className={isActive("/corporation/install")} onClick={() => navigate("/corporation/install")}>
          <i className="fa fa-plus-circle"></i> Bin Install
        </button>
      </div>

      {/* RIGHT: ACTION SECTION */}
      <div className="header-right">
        <button className="logout-pill" onClick={() => navigate("/")}>
          <i className="fa fa-sign-out"></i> Logout
        </button>
      </div>
    </nav>
  );
}