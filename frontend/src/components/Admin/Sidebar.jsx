import { Link, useNavigate } from "react-router-dom";
import "./Sidebar.css";

function Sidebar({ isOpen = false, onClose }) {
  const navigate = useNavigate();

  const handleAction = (path) => {
    onClose?.();
    navigate(path);
  };

  return (
    <aside className={`sidebar ${isOpen ? "open" : ""}`}>
      <div className="sidebar-header">
        <h1 className="logo">Duch</h1>
        {onClose && (
          <button
            type="button"
            className="sidebar-close"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            ×
          </button>
        )}
      </div>

      <nav className="menu">
        <Link to="/" onClick={onClose}>Home</Link>
        <Link to="/admin/dashboard" onClick={onClose}>Dashboard</Link>
        <Link to="/admin/users" onClick={onClose}>Users</Link>
        <Link to="/admin/archives" onClick={onClose}>Archives</Link>
      </nav>

      <div className="actionss">
        <button type="button" onClick={() => handleAction("/admin/add-category")}>
          + ADD CATEGORY
        </button>

        <button type="button" onClick={() => handleAction("/admin/add-product")}>
          + Add Product
        </button>
      </div>

      <div className="stats">
        <h4>Dashboard Stats</h4>
        <p>Total Users: 3</p>
        <p>Total Products: 12</p>
        <p>Revenue: ₹2450</p>
      </div>
    </aside>
  );
}

export default Sidebar;