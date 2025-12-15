import React from "react";
import "./Netflix_Login.css";
import { Link, useNavigate } from "react-router-dom";

const Netflix_Login = () => {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const navigate = useNavigate();

  // Backend URL from .env
  const BACKEND_URL = process.env.VITE_BACKEND_URL;

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${BACKEND_URL}/api/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Login successful!");

        // Save logged-in user (needed for Stripe & auth)
        localStorage.setItem("user", JSON.stringify(data.user));

        navigate("/movies");
      } else {
        alert(data.message || "Invalid login credentials");
      }
    } catch (error) {
      console.error("Login Error:", error);
      alert("Server error. Please try again later.");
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
          <h1>Sign In</h1>

          <form onSubmit={handleLogin}>
            <input
              type="text"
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

            <button type="submit" className="login-button">
              Sign In
            </button>
          </form>

          <p className="or">OR</p>

          <button className="code-button">Use a sign-in code</button>

          <a href="#" className="forgot">
            Forgot password?
          </a>

          <div className="remember">
            <input type="checkbox" />
            <label className="rem">Remember me</label>
          </div>

          <p className="signup-text">
            New to Netflix?{" "}
            <Link to="/signup" className="Netflix_landing">
              Sign up now.
            </Link>
          </p>

          <p className="captcha-note">
            This page is protected by Google reCAPTCHA to ensure you're not a
            bot.
            <br />
            <a href="#"> Learn more.</a>
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer-container">
        <p className="footer-call">
          Questions? Call{" "}
          <a href="tel:000-800-919-1743">000-800-919-1743</a> (Toll-Free)
        </p>

        <div className="footer-links">
          <a href="#">FAQ</a>
          <a href="#">Help Centre</a>
          <a href="#">Terms of Use</a>
          <a href="#">Privacy</a>
          <a href="#">Cookie Preferences</a>
          <a href="#">Corporate Information</a>
        </div>

        <div className="footer-lang">
          <select>
            <option>English</option>
            <option>Hindi</option>
            <option>Malayalam</option>
          </select>
        </div>
      </footer>
    </>
  );
};

export default Netflix_Login;



