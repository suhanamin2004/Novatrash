import { Link } from "react-router-dom";
import ExplorePage from "./ExplorePage";
import "./home.css"; // ← CSS file

export default function HomeLanding() {
  return (
    <div>
      {/* Navigation Bar */}
      <nav className="nav">
        <div className="nav-container">
          <Link to="/" className="logo">♻ Eco Management</Link>

          <ul className="nav-menu">
            <li className="nav-item">
              <span className="nav-link">About ▼</span>
              <ul className="dropdown-menu">
                <li><Link to="/explore#section-4">Municipal Waste Management</Link></li>
                <li><Link to="/explore#section-7">Biogas Management</Link></li>
              </ul>
            </li>

            <li className="nav-item">
              <span className="nav-link">Login ▼</span>
              <ul className="dropdown-menu">
                <li><Link to="/corporation/login">MWMC</Link></li>
                <li><Link to="/biogas/login">BMC</Link></li>
              </ul>
            </li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to Eco Management</h1>
          <p>Sustainable Solutions for Waste & Biogas Management</p>
          <Link to="/explore" className="hero-btn">Explore Now</Link>
        </div>
      </section>

      {/* Features Section */}
      <div className="container">
        <h2 className="section-title" id="features">Our Services</h2>

        <div className="features">
          <div
            className="feature-card"
            onClick={() => (window.location.href = "/explore#section-4")}
          >
            <div className="feature-icon">🗑</div>
            <h3>AI Dustbins</h3>
          </div>

          <div
            className="feature-card"
            onClick={() => (window.location.href = "/explore#section-7")}
          >
            <div className="feature-icon">⚡</div>
            <h3>Biogas Energy</h3>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer>
        <p>© 2025 Eco Management. All rights reserved.</p>
        <p>Dedicated to sustainable and clean environment solutions.</p>
      </footer>
    </div>
  );
}
