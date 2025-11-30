import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Login.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await API.post("/auth/login", {
        username,
        password,
      });

      const { token, role } = response.data;

      localStorage.setItem("token", token);
      localStorage.setItem("role", role);

      navigate("/movies");
    } catch (err) {
      setError(err.response?.data?.detail || "Invalid username or password");
    }
  };

  return (
    <div className='login-container'>
      <div className='login-card'>
        <h2 className='login-title'>Welcome Back</h2>

        <form onSubmit={handleLogin} className='login-form'>
          <input
            type='text'
            placeholder='Username'
            className='login-input'
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type='password'
            placeholder='Password'
            className='login-input'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type='submit' className='login-btn'>
            Login
          </button>

          {error && <p className='login-error'>{error}</p>}
        </form>
      </div>
    </div>
  );
}

export default Login;
