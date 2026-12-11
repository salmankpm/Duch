import { useLocation, useNavigate } from "react-router-dom";
import "./Navbar.css";

const BREADCRUMB_LABELS = {
  "/admin/dashboard": "Products",
  "/admin/archives": "Archives",
  "/admin/add-product": "Add Product",
  "/admin/add-category": "Add Category",
  "/admin/users": "Users",
};

function Navbar({ onMenuClick, isSidebarOpen = false }) {
  const navigate = useNavigate();
  const location = useLocation();
  const currentSection = BREADCRUMB_LABELS[location.pathname] || "Products";

  const handleLogout = () => {
    localStorage.removeItem("admin");
    localStorage.removeItem("adminData");
    navigate("/");
  };

  return (
    <header className="admin-navbar">
      <div className="admin-navbar-left">
        {onMenuClick && (
          <button
            type="button"
            className="admin-menu-btn"
            onClick={onMenuClick}
            aria-label={isSidebarOpen ? "Close sidebar" : "Open sidebar"}
            aria-expanded={isSidebarOpen}
          >
            <span />
            <span />
            <span />
          </button>
        )}
        <div className="breadcrumb" title={`Home / Admin / ${currentSection}`}>
          Home / Admin / {currentSection}
        </div>
      </div>
      <button type="button" className="logout" onClick={handleLogout}>
        Logout
      </button>
    </header>
  );
}

export default Navbar;