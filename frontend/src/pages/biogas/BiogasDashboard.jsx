import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import AdminHeader from "../corporation/corpHeader";
import "../css/BinList.css";
import { io } from "socket.io-client";


export default function BinList() {
  const [bins, setBins] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

useEffect(() => {
  fetchBins();

  const socket = io("http://localhost:4000");

  socket.on("bin-update", updatedBin => {
    setBins(prev =>
      prev.map(bin =>
        bin.name === updatedBin.name
          ? { ...updatedBin }
          : bin
      )
    );
  });

  return () => socket.disconnect();
}, []);


  async function fetchBins() {
    try {
      let res = await api.get("/api/bio/getBins");
      setBins(res.data);
    } catch (err) { console.error(err); } 
    finally { setLoading(false); }
  }

  const getStatusType = (v) => v <= 40 ? "low" : v <= 75 ? "medium" : "full";

  return (
    <div className="dashboard-viewport">
     
      {/* Dynamic Background Layers */}
      <div className="mesh-gradient"></div>
      <div className="glass-overlay"></div>
      
      <div className="content-wrapper">
        <header className="main-header">
          <div className="header-text">
            <h1><span className="gradient-text">Plastic Bins</span> </h1>
            
          </div>
          <div className="header-actions">
            <button className="logout-pill" onClick={() => navigate("/")}>
          <i className="fa fa-sign-out"></i> Logout
        </button>
          </div>
        </header>

        {/* Status Summary */}
        <div className="status-cards-row">
            <div className="glass-card info">
                <span className="card-icon">📊</span>
                <div className="card-data">
                    <span className="count">{bins.length}</span>
                    <span className="label">Total Units</span>
                </div>
            </div>
            <div className="glass-card warning">
                <span className="card-icon">⚠️</span>
                <div className="card-data">
                    <span className="count">{bins.filter(b => b.status > 75).length}</span>
                    <span className="label">Critical Fill</span>
                </div>
            </div>
        </div>

        <div className="main-table-card">
          <table className="modern-table">
            <thead>
              <tr>
                <th>Bin ID</th>
                <th>Location</th>
                <th className="hide-mobile">Pincode</th>
                <th>Capacity</th>
                <th className="text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {bins.map((bin) => {
                const type = getStatusType(bin.status);
                return (
                  <tr key={bin._id} className="row-hover">
                    <td>
                      <div className="id-cell">
                        <div className={`status-glow ${type}`}></div>
                        <span>{bin.name}</span>
                      </div>
                    </td>
                    <td>
                      <div className="loc-cell">
                        <strong>{bin.area},</strong><br/>
                        <span>{bin.city}</span>
                      </div>
                    </td>
                    <td className="hide-mobile">
                        <span className="pincode-tag">{bin.pincode}</span>
                    </td>
                    <td>
                      <div className="progress-container">
                        <div className="progress-text">
                            <span className={`percentage ${type}`}>{bin.status}%</span>
                        </div>
                        <div className="progress-rail">
                          <div className={`progress-fill ${type}`} style={{width: `${bin.status}%`}}></div>
                        </div>
                      </div>
                    </td>
                    <td className="text-right">
                      <button className="action-btn" onClick={() => navigate(`/corporation/track/${bin._id}`)}>
                        <span>Track</span>
                        <span className="arrow">→</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}