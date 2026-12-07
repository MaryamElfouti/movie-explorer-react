import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">Movie Explorer</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/popular">Popular</Link>
        <Link to="/top-rated">Top Rated</Link>
      </div>
    </nav>
  );
}

export default Navbar;