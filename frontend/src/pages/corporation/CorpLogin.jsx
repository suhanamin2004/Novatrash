import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../css/corp.css";
import api from "../../api/axios";

export default function MunicipalLogin() {
     const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  

  async function handleSubmit(e) {
 
    e.preventDefault();
    try {
      
      const res = await api.post(
        "/api/login/corporation",
        {
          username,
          password,
        }
      );

      alert(res.data.message);
      if(res.status===200){
        
       navigate("/corporation/home");
      }
     

      

      setUsername("");
      setPassword("");
    } catch (err) {
      console.log(err.message);
      
  alert( "Invalid username or password");
}

  }

  return (
    <div className="login-body">
      <div className="login-container">
        <div className="form-title">
          <h1>Login</h1>
          <p>Welcome back! Please enter your details.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              name="username"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <button type="submit" className="login-btn">
              <span>Login</span>
            </button>
          </div>
        </form>

       
      </div>
    </div>
  );
}
