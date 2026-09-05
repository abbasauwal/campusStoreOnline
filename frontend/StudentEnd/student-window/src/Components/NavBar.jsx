import AUNLogo from "../assets/AUN logo.png";
import "./NavBarStyle.css";

import { useState } from "react";
import { Link } from "react-router-dom";

const NavBar = ({ darkMode, setDarkMode }) => {
  return (
    <>
      <div className="navbar">
        <img src={AUNLogo} alt="AUN Logo" className="logo"></img>
        <ul className="NavText">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/products">Products</Link>
          </li>
          <li>About</li>
          <li>Contact</li>
        </ul>
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️" : "🌙"}
        </button>
      </div>
    </>
  );
};

export default NavBar;
