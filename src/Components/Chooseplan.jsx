import React from 'react';
import './Chooseplan.css';
import { loadStripe } from '@stripe/stripe-js';
import { useNavigate } from 'react-router-dom';

// Stripe key from .env
const stripePromise = loadStripe(
  process.env.REACT_APP_STRIPE_PUBLIC_KEY
);

function Chooseplan() {
  const navigate = useNavigate();

  // Backend URL from .env
  const BACKEND_URL = process.env.VITE_BACKEND_URL;

  const handleChooseplan = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const email = user ? user.email : null;

      const response = await fetch(`${BACKEND_URL}/checkout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          priceId: 'price_1SVQEJRcqFdQuVFr7tsYqW8T',
          email: email,
        }),
      });

      const data = await response.json();

      if (data.url) {
        window.location.href = data.url;
      } else {
        alert('Failed to create checkout session');
      }
    } catch (err) {
      console.error('Checkout Error:', err);
      alert('Payment error. Please try again.');
    }
  };

  return (
    <div className="netflix-container">
      <header className="netflix-header">
        <h1 className="logo">NETFLIX</h1>
        <button
          className="signout-btn"
          onClick={() => navigate('/login')}
        >
          Sign Out
        </button>
      </header>

      <main className="content">
        <div className="check-icon">✔</div>
        <p className="step-text">
          Step <strong>2 of 2</strong>
        </p>
        <h2 className="title">Tap To Subscribe</h2>

        <button className="next-btn" onClick={handleChooseplan}>
          SUBSCRIBE
        </button>
      </main>

      <footer className="footer"></footer>
    </div>
  );
}

export default Chooseplan;
