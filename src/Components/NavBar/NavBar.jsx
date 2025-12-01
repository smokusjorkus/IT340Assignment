import React from "react";
import "./NavBar.css";
import { Link } from "react-router-dom";

export default function NavBar() {
  return (
    <div className="navbar-container">
      <h1 className="nav-bar-title">My React Activities</h1>

      <div className="button-group">
        <Link to="/" className="home-button">
          Home
        </Link>
        <Link to="/ListOfActivities" className="activities-button">
          Activities
        </Link>
      </div>
    </div>
  );
}
