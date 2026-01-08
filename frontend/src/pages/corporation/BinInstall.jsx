import { useState } from "react";
import axios from "axios";
import "../css/BinInstall.css";
import api from "../../api/axios";

export default function BinInstall() {
  const [binname, setDeviceId] = useState("");
  const [area, setArea] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");
  const [binType, setBinType] = useState("wet");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");

  // 📌 Auto-get location
  function fetchLocation() {
    if (!navigator.geolocation) {
      alert("Geolocation not supported.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLatitude(pos.coords.latitude.toFixed(6));
        setLongitude(pos.coords.longitude.toFixed(6));
      },
      (err) => {
        alert("Location access denied.");
        console.error(err);
      }
    );
  }

  async function submit(e) {
    e.preventDefault();
   
     
    let res = await api.post("/api/addBin", {
      binname,
      area,
      city,
      pincode,
      binType,
      latitude,
      longitude,
    });

    alert("Bin Registered!");

    setDeviceId("");
    setArea("");
    setCity("");
    setPincode("");
    setLatitude("");
    setLongitude("");
  }

  return (
    <div className="bininstall-page">
      <h1 className="title">🗑 Install New Smart Bin</h1>
      <p className="subtitle">Register a new IoT-powered waste bin with GPS tracking</p>

      <form className="bin-card" onSubmit={submit}>
        <div className="form-group">
          <label>Bin Name</label>
          <input value={binname} onChange={(e) => setDeviceId(e.target.value)} required />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Area</label>
            <input value={area} onChange={(e) => setArea(e.target.value)} required />
          </div>

          <div className="form-group">
            <label>City</label>
            <input value={city} onChange={(e) => setCity(e.target.value)} required />
          </div>
        </div>

        <div className="form-group">
          <label>Pincode</label>
          <input value={pincode} onChange={(e) => setPincode(e.target.value)} required />
        </div>

        <div className="form-group">
          <label>Bin Type</label>
          <select value={binType} onChange={(e) => setBinType(e.target.value)}>
            <option value="wet">Wet</option>
            <option value="dry">Dry</option>
          </select>
        </div>

        <div className="location-box">
          <button type="button" className="loc-btn" onClick={fetchLocation}>
            📍 Get GPS Location
          </button>

          <div className="coords">
            <input value={latitude} placeholder="Latitude" readOnly />
            <input value={longitude} placeholder="Longitude" readOnly />
          </div>
        </div>

        <button className="submit-btn">Register Bin</button>
      </form>
    </div>
  );
}
