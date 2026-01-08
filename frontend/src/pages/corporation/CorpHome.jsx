import React from "react";
import { useNavigate } from "react-router-dom";
import "../css/AdminDashboard.css";
import api from "../../api/axios";

export default function AdminDashboard({ user, post, product, adoption, rescuer }) {
  const navigate = useNavigate();

  return (
    <div className="admin-body">

      {/* HEADER */}
      <header className="header">
        <h1>SEgre TEch</h1>

        <div className="logo">
          <img src="/images/logo1.jpg" alt="Logo" />
        </div>
      </header>

      {/* TOP TITLE */}
      <div className="a1">
        <h2>ADMIN DASHBOARD</h2>
      </div>

      <div className="a4">
        
        {/* LEFT SIDEBAR */}
        <div className="a2">
          <button className="btn active" onClick={() => navigate("/corporation/home")}>Dashboard</button>
          <button className="btn" onClick={() => navigate("/corporation/dashboard")}>Bin Details</button>
          <button className="btn" onClick={() => navigate("/corporation/verify")}>Client Approval</button>
          <button className="btn" onClick={() => navigate("/corporation/install")}>Add Bins</button>
         
        </div>

        {/* MAIN DASHBOARD CARDS */}
        <div className="a3">

          <div className="b1" onClick={() => navigate("/corporation/dashboard")}>
            <h5><i className="fa fa-user"></i><br />Bin Details</h5>
            <h4>{user}</h4>
          </div>

          <div className="b1" onClick={() => navigate("/corporation/verify")}>
            <h5><i className="fa fa-paw"></i><br />Client Approval</h5>
            <h4>{post}</h4>
          </div>

          <div className="b1" onClick={() => navigate("/corporation/install")}>
            <h5><i className="fa fa-rocket"></i><br />Add Bins</h5>
            <h4>{product}</h4>
          </div>

        

          <div className="a7">
            <button onClick={() => navigate("/logout")}>
              <i className="fa fa-sign-out"></i>&nbsp; Logout
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
