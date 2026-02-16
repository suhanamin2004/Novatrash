import { useState } from "react";
import api from "../../api/axios";
import "../css/BinInstall.css";
import AdminHeader from "./corpHeader";
import { useNavigate } from "react-router-dom";

export default function BinInstall() {
  // Shared State
  const [area, setArea] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const navigate=useNavigate()
  
  // Specific Bin Names
  const [plasticBinName, setPlasticBinName] = useState("");
  const [otherBinName, setOtherBinName] = useState("");

  const [isLocating, setIsLocating] = useState(false);

  function fetchLocation() {
    if (!navigator.geolocation) return alert("Geolocation not supported.");
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLatitude(pos.coords.latitude.toFixed(6));
        setLongitude(pos.coords.longitude.toFixed(6));
        setIsLocating(false);
      },
      () => {
        alert("Location access denied.");
        setIsLocating(false);
      }
    );
  }

  async function submit(e) {
    e.preventDefault();
    try {
      // Register both bins with their unique names
      const binData = [
        { name: plasticBinName, type: "plastic" },
        { name: otherBinName, type: "other" }
      ];

      const requests = binData.map(bin => 
        api.post("/api/addBin", {
          binname: bin.name,
          area,
          city,
          pincode,
          binType: bin.type,
          latitude,
          longitude,
        })
      );

      await Promise.all(requests);
      alert("Both bins registered successfully!");
      navigate("/corporation/home")
      
      // Clear specific names only, keep location for next install if needed
      setPlasticBinName("");
      setOtherBinName("");
    } catch (err) {
      alert("Error registering bins.");
    }
  }

  return (
    <>
    <AdminHeader />
    
    <div className="install-viewport">
      
      <div className="mesh-bg"></div>
      
      <div className="install-container">
        <div className="glass-form-card">
          <header className="form-header">
            <h1>  <span className="gradient-text">Bin Deployment Form</span></h1>
            
          </header>

          <form onSubmit={submit}>
            {/* --- SHARED LOCATION SECTION --- */}
            <div className="form-section">
              <h3 className="section-label">📍 Common Location</h3>
              <div className="form-grid">
                <div className="input-box full">
                  <label>Area / Landmark</label>
                  <input value={area} onChange={(e) => setArea(e.target.value)} required />
                </div>
                <div className="input-box">
                  <label>City</label>
                  <input value={city} onChange={(e) => setCity(e.target.value)} required />
                </div>
                <div className="input-box">
                  <label>Pincode</label>
                  <input value={pincode} onChange={(e) => setPincode(e.target.value)} required />
                </div>
              </div>

              <div className="location-action-row">
                <button type="button" className={`loc-sync-btn ${isLocating ? 'active' : ''}`} onClick={fetchLocation}>
                  {isLocating ? "🛰️ Syncing GPS..." : "🎯 Capture Current GPS"}
                </button>
                <div className="coord-pills">
                  <span>{latitude || "0.0000"}</span>
                  <span>{longitude || "0.0000"}</span>
                </div>
              </div>
            </div>

            <hr className="divider" />

            {/* --- UNIQUE IDENTIFIER SECTION --- */}
            <div className="form-section">
              <h3 className="section-label">🆔 Bin Identifiers (As per Label)</h3>
              <div className="twin-inputs">
                <div className="id-card plastic">
                  <div className="label-tag">PLASTIC</div>
                  <label>Enter Bin ID</label>
                  <input 
                    placeholder="e.g. PL-001" 
                    value={plasticBinName} 
                    onChange={(e) => setPlasticBinName(e.target.value)} 
                    required 
                  />
                </div>
                <div className="id-card other">
                  <div className="label-tag">OTHER</div>
                  <label>Enter Bin ID</label>
                  <input 
                    placeholder="e.g. GN-001" 
                    value={otherBinName} 
                    onChange={(e) => setOtherBinName(e.target.value)} 
                    required 
                  />
                </div>
              </div>
            </div>

            <button className="deploy-btn">Confirm Twin Installation</button>
          </form>
        </div>
      </div>
    </div>
    </>
  );
}