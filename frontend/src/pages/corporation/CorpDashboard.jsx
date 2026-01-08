import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/BinList.css";
import api from "../../api/axios";
import { io } from "socket.io-client";

export default function BinList() {
  const [bins, setBins] = useState([]);
  const [filter, setFilter] = useState("all");
  const navigate = useNavigate();

  useEffect(() => {
    // 🔌 Create socket INSIDE effect
    const socket = io("http://localhost:4000");

    // 1️⃣ Initial DB load
    const loadBins = async () => {
      const res = await api.get("/api/getBins");
      setBins(res.data);
    };

    loadBins();

   socket.on("bin-update", updatedBin => {
  setBins(prev =>
    prev.map(bin =>
      bin.name === updatedBin.name ? updatedBin : bin
    )
  );
});


    return () => {
      socket.disconnect();
    };
  }, []);

  async function track(id) {
    const res = await api.get(`/api/track/${id}`);
    if (res.status === 200) {
      navigate(`/corporation/track/${id}`);
    }
  }

  function getStatus(capacity) {
    if (capacity <= 40) return "low";
    if (capacity <= 75) return "medium";
    return "full";
  }

  const filteredBins =
    filter === "all"
      ? bins
      : bins.filter(b => b.binType === filter);

  return (
    <div className="binlist-page">
      <h1 className="title">📦 Installed Bins</h1>
      <p className="subtitle">View and track all registered smart bins</p>

      <div className="filter-buttons">
        <button onClick={() => setFilter("all")}>Show All</button>
        <button onClick={() => setFilter("wet")}>Wet Waste</button>
        <button onClick={() => setFilter("dry")}>Dry Waste</button>
      </div>

      <div className="bin-table">
        <div className="table-header">
          <span>Bin Name</span>
          <span>Area</span>
          <span>City</span>
          <span>Pincode</span>
          <span>Type</span>
          <span>Status</span>
          <span>Track</span>
        </div>

        {filteredBins.map(bin => {
          const status = getStatus(bin.status);

          return (
            <div key={bin._id} className="table-row">
              <span>{bin.name}</span>
              <span>{bin.area}</span>
              <span>{bin.city}</span>
              <span>{bin.pincode}</span>
              <span>{bin.binType}</span>
              <span className={`status ${status}`}>
                {status.toUpperCase()} ({bin.status}%)
              </span>
              <button onClick={() => track(bin._id)}>📍 Track</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
