import React from "react";
import "./NetflixLanding.css";
import Slider from 'react-slick';
import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useNavigate } from "react-router-dom";


const NetflixLandingPage = () => {
  const trendingData = [
    { rank: 1, title: "IDLI KADAI", img: "/images/idli_kadai.jpg" },
    { rank: 2, title: "HEY CALL HIM DOG", img: "/images/OG.jpg" },
    { rank: 3, title: "NARASIMHA", img: "/images/narasimha.jpg" },
    { rank: 4, title: "BAD BOYS BOLLYWOOD", img: "/images/badass.jpg" },
    { rank: 5, title: "LIYAARA", img: "/images/saiyaara.jpg" },
    { rank: 6, title: "DHRUVA", img: "/images/war.jpg" },
  ];

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 2,
    arrows: true,
  };

  const navigate = useNavigate();

  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    { question: "What is Netflix?", answer: "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries and more – on thousands of internet-connected devices." },
    { question: "How much does Netflix cost?", answer: "Watch Netflix on your smartphone, tablet, Smart TV, laptop or streaming device, all for one fixed monthly fee. Plans range from ₹149 to ₹649 a month." },
    { question: "Where can I watch?", answer: "Watch anywhere, anytime on an unlimited number of devices. Stream online or download shows to watch offline." },
    { question: "How do I cancel?", answer: "Netflix is flexible. Cancel anytime by going to your account settings. No cancellation fees." },
    { question: "What can I watch on Netflix?", answer: "Netflix has an extensive library of feature films, documentaries, TV shows, anime, award-winning Netflix originals, and more." },
    { question: "Is Netflix good for kids?", answer: "Netflix has a Kids experience with parental controls so parents can guide children's viewing experience." }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      <div className="netflix-background">
        <div className="netflix-overlay">
          <header className="netflix-header">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
              alt="Netflix"
              className="netflix-logo"
            />
            <div className="netflix-lang-signin">
              <select className="netflix-lang-select">
                <option>English</option>
                <option>Hindi</option>
                <option>Malayalam</option>
              </select>
              <Link to="/login" className="netflix-signinbtn">Sign In</Link>
            </div>
          </header>

          <main className="netflix-main-content">
            <h1 className="netflix-title">
              Unlimited movies,
              <br /> shows, and more
            </h1>
            <h2 className="netflix-subtitle">Starts at ₹149. Cancel at any time.</h2>
            <p className="netflix-description">
              Ready to watch? Enter your email to create or restart your membership.
            </p>
            <form className="netflix-form">
              <input type="email" placeholder="Email address" className="netflix-email" />
              <Link to="/sign" className="netflix-getbtn">Get Started</Link>
            </form>
          </main>
        </div>
      </div>
      {/* trending section */}
      <div className="netflix-section">
      <h2 className="section-title">Trending Now</h2>
      <Slider {...settings} className="trending-carousel">
        {trendingData.map((item) => (
          <div key={item.rank} className="trending-card">
            <div className="card-rank">{item.rank}</div>
            <img src={item.img} alt={item.title} className="card-image" />
          </div>
        ))}
      </Slider>

      {/* Reasons to Join Section */}
      <h2 className="reasons-heading">More reasons to join</h2>
      <div className="reasons-grid">
        <div className="reason-card">
          <h3>Enjoy on your TV</h3>
          <p>Watch on smart TVs, PlayStation, Xbox, Chromecast and more.</p>
        </div>

        <div className="reason-card">
          <h3>Download your shows to watch offline</h3>
          <p>Save your favourites easily and always have something to watch.</p>
        </div>

        <div className="reason-card">
          <h3>Watch everywhere</h3>
          <p>Stream unlimited movies and TV shows on any device.</p>
        </div>

        <div className="reason-card">
          <h3>Create profiles for kids</h3>
          <p>A space made just for them — free with your membership.</p>
        </div>
      </div>

    </div>
      {/* FAQ Section */}
      <div className="faq-section">
      <h2 className="faq-title">Frequently Asked Questions</h2>

      {faqs.map((faq, index) => (
        <div key={index} className="faq-item" onClick={() => toggleFAQ(index)}>
          <div className="faq-question">
            {faq.question}
            <span className="faq-icon">{openIndex === index ? "×" : "+"}</span>
          </div>

          {openIndex === index && <div className="faq-answer">{faq.answer}</div>}
        </div>
      ))}
    </div>
    {/* Footer */}
    <div className="footer">
      <div className="footer-top">
        <p>Ready to watch? Enter your email to create or restart your membership.</p>
        <div className="email-form">
          <input type="text" placeholder="Email address" />
          <button className="get-start" onClick={() => navigate("/sign")}>Get Started</button>
        </div>
      </div>

      <div className="footer-call">
        <p>Questions? Call <a href="#">000-800-919-1743</a></p>
      </div>

      <div className="footer-links">
        <ul>
          <li>FAQ</li>
          <li>Investor Relations</li>
          <li>Privacy</li>
          <li>Speed Test</li>
        </ul>

        <ul>
          <li>Help Centre</li>
          <li>Jobs</li>
          <li>Cookie Preferences</li>
          <li>Legal Notices</li>
        </ul>

        <ul>
          <li>Account</li>
          <li>Ways to Watch</li>
          <li>Corporate Information</li>
          <li>Only on Netflix</li>
        </ul>

        <ul>
          <li>Media Centre</li>
          <li>Terms of Use</li>
          <li>Contact Us</li>
        </ul>
      </div>

      <div className="footer-lang">
        <select>
          <option>English</option>
          <option>हिन्दी</option>
        </select>
      </div>

      <p className="footer-country">Netflix India</p>

      <p className="footer-note">
        This page is protected by Google reCAPTCHA to ensure you're not a bot. &nbsp;
        <a href="#">Learn more.</a>
      </p>
    </div>
    </>
  );
};

export default NetflixLandingPage;


