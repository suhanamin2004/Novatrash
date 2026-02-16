import { Link } from "react-router-dom";
import ExplorePage from "./ExplorePage";
import "./home.css"; // ← CSS file

export default function HomeLanding() {
  return (
    <div>
      {/* Navigation Bar */}
      <nav className="nav">
        <div className="nav-container">
          <div className="nav-left">
      <img src="NovaTrash1.png" alt="NovaTrash Logo" className="logo-img" />
    </div>

    {/* Center: Heading */}
    <div className="nav-center">
      <Link to="/" className="logo-text">Nova Trash</Link>
    </div>
          <ul className="nav-menu">
            <li className="nav-item">
              <span className="nav-link">About ▼</span>
              <ul className="dropdown-menu">
                <li><Link to="/explore#section-1">Municipal Waste Management</Link></li>
                <li><Link to="/explore#section-4">Dustbin  Management</Link></li>
                <li><Link to="/explore#section-7">Recycle Management</Link></li>
              </ul>
            </li>

            <li className="nav-item">
              <span className="nav-link">Login ▼</span>
              <ul className="dropdown-menu">
                <li><Link to="/corporation/login">Muncipality</Link></li>
                <li><Link to="/recycle/login">Recycle</Link></li>
              </ul>
            </li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to Nova Trash</h1>
          <p>Sustainable Solutions for Waste & Recycle Management</p>
          <Link to="/explore" className="hero-btn">Explore Now</Link>
        </div>
      </section>

      {/* Features Section */}
      

      {/* Footer */}
      <footer>
        <p>© 2025 Nova Trash. All rights reserved.</p>
        <p>Dedicated to sustainable and clean environment solutions.</p>
      </footer>
    </div>
  );
}
