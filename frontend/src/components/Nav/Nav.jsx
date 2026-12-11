import React, { useEffect, useRef, useState } from "react";
import "./Nav.css";
import { useNavigate } from "react-router-dom";
import Button from "../button/button";
import { useCart } from "../../context/cartContext";

function readStoredUser() {
  try {
    const raw = localStorage.getItem("user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

const Nav = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(readStoredUser);
  const [isAdmin, setIsAdmin] = useState(
    () => localStorage.getItem("admin") === "true"
  );
  const accountRef = useRef(null);
  const navigate = useNavigate();
  const { cartCount, toggleCart, openCart } = useCart();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (accountRef.current && !accountRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setShowDropdown(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleNavNavigate = (path) => {
    setShowDropdown(false);
    setMobileMenuOpen(false);
    navigate(path);
  };

  const handleUserLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setShowDropdown(false);
  };

  const handleAdminLogout = () => {
    localStorage.removeItem("admin");
    localStorage.removeItem("adminData");
    setIsAdmin(false);
    setShowDropdown(false);
  };

  const accountLabel = user?.name ? user.name.split(" ")[0] : "Account";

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
        <div className="logo" onClick={() => navigate("/")}>
          DUCH
        </div>
      </div>

      <ul className={`nav-links ${mobileMenuOpen ? "open" : ""}`}>
        <li className="active" onClick={() => setMobileMenuOpen(false)}>
          Catalog
        </li>
        <li onClick={() => setMobileMenuOpen(false)}>Puffers</li>
        <li onClick={() => setMobileMenuOpen(false)}>Boots</li>
      </ul>

      <div className="nav-icons">
        {/* CART BUTTON */}
        <button
          type="button"
          className="btn nav-cart-btn"
          onClick={() => {
            setShowDropdown(false);
            toggleCart();
          }}
        >
          <span>Cart</span>
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </button>

        {/* ACCOUNT DROPDOWN */}
        <div
          ref={accountRef}
          className={`account ${showDropdown ? "active" : ""}`}
        >
          <Button
            name={accountLabel}
            onClick={() => setShowDropdown((prev) => !prev)}
          />

          <div className="dropdown">
            {user ? (
              <>
                <div className="dropdown-user">
                  <strong>{user.name || "User"}</strong>
                  {user.email && <span>{user.email}</span>}
                </div>
                <button
                  type="button"
                  className="dropdown-item"
                  onClick={() => {
                    setShowDropdown(false);
                    openCart();
                  }}
                >
                  My Cart ({cartCount})
                </button>
                <button
                  type="button"
                  className="dropdown-item danger"
                  onClick={handleUserLogout}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <div className="dropdown-title">User</div>
                <button
                  type="button"
                  className="dropdown-item"
                  onClick={() => handleNavNavigate("/login")}
                >
                  Login
                </button>
                <button
                  type="button"
                  className="dropdown-item"
                  onClick={() => handleNavNavigate("/signup")}
                >
                  Signup
                </button>
              </>
            )}

            <hr className="dropdown-divider" />

            <div className="dropdown-title">Admin</div>
            {isAdmin ? (
              <>
                <button
                  type="button"
                  className="dropdown-item"
                  onClick={() => handleNavNavigate("/admin/dashboard")}
                >
                  Dashboard
                </button>
                <button
                  type="button"
                  className="dropdown-item danger"
                  onClick={handleAdminLogout}
                >
                  Admin Logout
                </button>
              </>
            ) : (
              <button
                type="button"
                className="dropdown-item"
                onClick={() => handleNavNavigate("/admin/login")}
              >
                Admin Login
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Nav;