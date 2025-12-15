import React from "react";
import { useNavigate } from "react-router-dom";
import "./Choose.css";

const Choose = () => {
  const navigate = useNavigate();

  const handleNext = () => {
    navigate("/chooseplan"); 
  };

  return (
    <div className="netflix-container">
      <header className="netflix-header">
        <h1 className="logo">NETFLIX</h1>
        <button className="signout-btn" onClick={() => navigate("/login")}>Sign Out</button>
      </header>

      <main className="content">
        <div className="check-icon">✔</div>
        <p className="step-text">
          Step <strong>1 of 2</strong>
        </p>
        <h2 className="title">Choose your plan</h2>

        <ul className="benefits">
          <li>No commitments, cancel anytime.</li>
          <li>Everything on Netflix for one low price.</li>
          <li>No ads, no additional fees. Ever.</li>
        </ul>

        <button className="next-btn" onClick={handleNext}>
          Next
        </button>
      </main>

      <footer className="footer"></footer>
    </div>
  );
};

export default Choose;

