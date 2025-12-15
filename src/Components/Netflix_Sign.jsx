import React from "react";
import "./Netflix_Sign.css";
import { Link, useNavigate } from "react-router-dom";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

const Netflix_Sign = () => {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${BACKEND_URL}/api/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Registration successful!");
        navigate("/login");
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Registration failed");
    }
  };

  return (
    <>
      <div className="login-container">
        <div className="login-bg"></div>

        <img
          src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
          alt="Netflix Logo"
          className="login-logo"
        />

        <div className="login-content">
          <h1>Sign Up</h1>

          <form onSubmit={handleRegister}>
            <input
              type="text"
              className="login-input"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <input
              type="email"
              className="login-input"
              placeholder="Email or mobile number"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              className="login-input"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button type="submit" className="netflix-signin">
              Sign Up
            </button>
          </form>

          <div className="remember">
            <input type="checkbox" /> <label className="rem">Remember me</label>
          </div>

          <p className="captcha-note">
            This page is protected by Google reCAPTCHA to ensure you're not a bot.
            <br />
            <a href="#">Learn more.</a>
          </p>
        </div>
      </div>
    </>
  );
};

export default Netflix_Sign;
