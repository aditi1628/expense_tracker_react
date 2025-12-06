import { useState } from "react";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../redux/authSlice";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../theme/ThemeContext.jsx";
import "../styles/login.css";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { dark, toggle } = useTheme();

  const handleLogin = (e) => {
    e.preventDefault();

    if (username === "aditi" && password === "1628") {
      dispatch(loginSuccess("token_aditi_1628"));
      navigate("/");
    } else {
      alert("Invalid username or password!");
    }
  };

  return (
    <div className="login-container">
      {/* 🌗 Theme Toggle Icon */}
      <button className="theme-toggle-btn login-toggle" onClick={toggle}>
        {dark ? "☀️" : "🌙"}
      </button>

      <form className="login-box" onSubmit={handleLogin}>
        <h2>Login</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;
