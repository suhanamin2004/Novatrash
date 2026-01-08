import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import api from "../../api/axios";
import "../css/BinList.css";

export default function BinList() {
  const [bins, setBins] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getinfo();
  }, []);

  async function getinfo() {
   
    let res = await api.get("/api/bio/getBins");
    setBins(res.data);
  }

  async function track(id) {
     
      const res = await api.get(`/api/track/${id}`);
  
      if (res.status === 200) {
        navigate(`/corporation/track/${id}`);
      }
    }
  

  // ✅ ADDED FUNCTION
  function getStatus(value) {
    if (value <= 40) return "low";
    if (value <= 75) return "medium";
    return "full";
  }

  return (
    <div className="binlist-page">
      <h1 className="title">📦 Installed Bins</h1>
      <p className="subtitle">View and track all registered smart bins</p>

      <div className="bin-table">
        <div className="table-header">
          <span>Bin Name</span>
          <span>Area</span>
          <span>City</span>
          <span>Pincode</span>
          <span style={{ textAlign: "center" }}>Status</span>
          <span style={{ textAlign: "center" }}>Track</span>
        </div>

        {bins.map((bin) => {
          const status = getStatus(bin.status);

          return (
            <div key={bin._id} className="table-row">
              <span>{bin.name}</span>
              <span>{bin.area}</span>
              <span>{bin.city}</span>
              <span>{bin.pincode}</span>

              {/* STATUS */}
              <span className={`status ${status}`}>
                {status.toUpperCase()} ({bin.status}%)
              </span>

               <button
                className="track-btn"
                onClick={() => track(bin._id)}
              >
                📍 Track
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
