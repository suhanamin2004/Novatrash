import { useState } from "react";
import { useNavigate } from "react-router-dom";

import axios from "axios";
import api from "../../api/axios";
import "../css/register.css";

export default function BiogasRegister() {
  const [organizationName, setOrganizationName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const navigate = useNavigate();
  function submit(e) {
    e.preventDefault();

    const data = {
      organizationName,
      ownerName,
      email,
      phone,
      address,
    };
    
    api
      .post("/api/biogasRegister", data)
      .then((res) => {
        alert("Application submitted successfully! You will be contacted soon.");

     
        setOrganizationName("");
        setOwnerName("");
        setEmail("");
        setPhone("");
        setAddress("");
        navigate("/")

      })
      .catch((err) => {
        console.error(err);
        alert("Something went wrong");
      });
  }

  return (
    <div className="bio-body">
      <div className="bio-container">
        <div className="bio-title">
          <h1>Apply for Partnership</h1>
          <p>Join us in sustainable wet-waste biogas production.</p>
        </div>

        <form onSubmit={submit}>
          <div className="bio-group">
            <label>Organization Name</label>
            <input
              type="text"
              value={organizationName}
              onChange={(e) => setOrganizationName(e.target.value)}
              placeholder="Enter organization name"
              required
            />
          </div>

          <div className="bio-group">
            <label>Owner / Contact Person</label>
            <input
              type="text"
              value={ownerName}
              onChange={(e) => setOwnerName(e.target.value)}
              placeholder="Enter full name"
              required
            />
          </div>

          <div className="bio-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter contact email"
              required
            />
          </div>

          <div className="bio-group">
            <label>Phone Number</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter phone number"
              required
            />
          </div>

          <div className="bio-group">
            <label>Business Address</label>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Enter complete address"
              required
            ></textarea>
          </div>

          <button type="submit" className="bio-btn">
            <span>Submit Application</span>
          </button>
        </form>

        <div className="bio-footer">
          Already partnered? <a href="/recycle/login">Login here</a>
        </div>
      </div>
    </div>
  );
}
