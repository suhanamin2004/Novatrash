import { useState } from "react";

import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../css/biol.css";
import { Link } from "react-router-dom";

import api from "../../api/axios";


export default function MunicipalLogin() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      
      const res = await api.post(
        "/api/login/recycle",
        {
          username,
          password,
        }
      );

      alert(res.data.message);
      if(res.status===200){
        
       navigate("/recycle/dashboard");
      }

      

      setUsername("");
      setPassword("");
    } catch (err) {
      console.error(err);
      alert("Invalid username or password");
    }
  }

  return (
    <div className="login-body1">
      <div className="login-container1">
        <div className="form-title1">
          <h1>Login</h1>
          <p>Welcome back! Please enter your details.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group1">
            <label>Username</label>
            <input
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="form-group1">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="form-group1">
            <button type="submit" className="login-btn1">
              <span>Login</span>
            </button>
          </div>
        </form>

        <div className="footer-link1">
          <Link to="/recycle/register">Apply For Partnership</Link>
        </div>
      </div>
    </div>
  );
}
