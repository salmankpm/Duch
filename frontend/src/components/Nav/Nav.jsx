import React, { useState } from "react";
import "./Nav.css";
import { useNavigate } from "react-router-dom";
import Button from "../button/button";

const Nav = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleNavNavigate = (path) => {
    setShowDropdown(false);
    setMobileMenuOpen(false);
    navigate(path);
  };

  return (
    <nav className="navbar">
      <div className="nav-left">
        <button
          type="button"
          className="nav-hamburger"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
        >
          <span />
          <span />
          <span />
        </button>
        <div className="logo">DUCH</div>
      </div>

      <ul className={`nav-links ${mobileMenuOpen ? "open" : ""}`}>
        <li className="active" onClick={() => setMobileMenuOpen(false)}>Catalog</li>
        <li onClick={() => setMobileMenuOpen(false)}>Puffers</li>
        <li onClick={() => setMobileMenuOpen(false)}>Boots</li>
      </ul>

      <div className="nav-icons">
        {/* CART BUTTON */}
        <Button name="Cart" />

        {/* ACCOUNT DROPDOWN */}
        <div className={`account ${showDropdown ? "active" : ""}`}>
          <Button
            name="Account"
            onClick={() => setShowDropdown(!showDropdown)}
          />

          <div className="dropdown">
            {/* USER SECTION */}
            <p className="dropdown-title">User</p>
            <p onClick={() => handleNavNavigate("/login")}>Login</p>
            <p onClick={() => handleNavNavigate("/signup")}>Signup</p>

            <hr />

            {/* ADMIN SECTION */}
            <p className="dropdown-title">Admin</p>
            <p onClick={() => handleNavNavigate("/admin/login")}>Login</p>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Nav;