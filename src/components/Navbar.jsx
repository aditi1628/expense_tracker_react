import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { useDispatch } from "react-redux";
import { logout } from "../redux/authSlice";
import { useTheme } from "../theme/ThemeContext.jsx"; // use the hook, not ThemeContext directly

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { dark, toggle } = useTheme(); // correct hook usage

  const handleLogout = () => {
    Cookies.remove("token");
    dispatch(logout());
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">Expense Tracker</div>

      <ul className="nav-links">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/add">Add</Link>
        </li>
        <li>
          <Link to="/history">History</Link>
        </li>

        {/* 🌗 Theme Toggle */}
        <li>
          <button className="theme-toggle-btn" onClick={toggle}>
            {dark ? "☀️" : "🌙"}
          </button>
        </li>

        {/* 🚪 Logout */}
        <li>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
