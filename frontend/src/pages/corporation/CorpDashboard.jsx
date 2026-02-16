import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminHeader from "./corpHeader";
import "../css/BinList1.css";
import api from "../../api/axios";
import { io } from "socket.io-client";

export default function BinList() {
  const [bins, setBins] = useState([]);
  const [filter, setFilter] = useState("all");
  const navigate = useNavigate();

  useEffect(() => {
    const socket = io("http://localhost:4000");

    const loadBins = async () => {
      try {
        const res = await api.get("/api/getBins");
        setBins(res.data);
      } catch (err) { console.error("Load failed", err); }
    };

    loadBins();

    socket.on("bin-update", updatedBin => {
      setBins(prev => prev.map(bin => 
        bin.name === updatedBin.name ? { ...updatedBin, lastActive: new Date() } : bin
      ));
    });

    return () => socket.disconnect();
  }, []);

  const getStatusClass = (val) => val <= 40 ? "low" : val <= 75 ? "medium" : "full";

  const filteredBins = filter === "all" 
    ? bins 
    : bins.filter(b => b.binType.toLowerCase() === filter.toLowerCase());

  return (
    <>
    <AdminHeader/>
   
    <div className="list-viewport">
      <div className="mesh-bg"></div>
      
      <div className="list-container">
        <header className="list-header">
          <div>
            <h1>📦 Acive <span className="gradient-text">Bins</span></h1>
            <p>Real-time {bins.length} smart Bins</p>
          </div>
          
          <div className="filter-pill-group">
            <button className={filter === "all" ? "active" : ""} onClick={() => setFilter("all")}>All</button>
            <button className={filter === "plastic" ? "active" : ""} onClick={() => setFilter("plastic")}>Plastic</button>
            <button className={filter === "other" ? "active" : ""} onClick={() => setFilter("other")}>Other</button>
          </div>
        </header>

        <div className="table-wrapper">
          <table className="glass-table">
            <thead>
              <tr>
                <th>Bin Identity</th>
                <th>Location Details</th>
                <th className="hide-mobile">Pincode</th>
                <th>Status</th>
                <th className="text-right">Navigation</th>
              </tr>
            </thead>
            <tbody>
              {filteredBins.map(bin => {
                const statusType = getStatusClass(bin.status);
                return (
                  <tr key={bin._id} className="bin-row">
                    <td>
                      <div className="name-cell">
                        <div className={`type-icon ${bin.binType}`}>
                          {bin.binType === 'plastic' ? '♻️' : '🗑️'}
                        </div>
                        <div className="name-meta">
                          <strong>{bin.name}</strong>
                          <span>{bin.binType.toUpperCase()} UNIT</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="loc-cell">
                        <strong>{bin.area},</strong><br/>
                        <span>{bin.city}</span>
                      </div>
                    </td>
                    <td className="hide-mobile">
                      <code className="pincode-tag">{bin.pincode}</code>
                    </td>
                    <td>
                      <div className="status-indicator">
                        <div className="status-label">
                          <span className={`dot ${statusType}`}></span>
                          {statusType.toUpperCase()} ({bin.status}%)
                        </div>
                        <div className="progress-rail">
                          <div className={`progress-bar ${statusType}`} style={{width: `${bin.status}%`}}></div>
                        </div>
                      </div>
                    </td>
                    <td className="text-right">
                      <button className="track-link-btn" onClick={() => navigate(`/corporation/track/${bin._id}`)}>
                        📍 <span>Track Live</span>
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
     </>
  );
}