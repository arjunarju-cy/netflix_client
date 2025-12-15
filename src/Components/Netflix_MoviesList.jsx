import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Netflix_MoviesList.css";
import videoFile from "../assets/videos/netflix_trailer.mp4";

const Netflix_MoviesList = () => {
  const [hoverItem, setHoverItem] = useState(null);

  const data = [
    {
      title: "Hollywood Movies",
      items: [
        { img: "/images/1917.jpg" },
        { img: "/images/deadpool.jpg" },
        { img: "/images/johnwick.jpeg" },
        { img: "/images/joker.jpg" },
        { img: "/images/predator.jpg" },
        { img: "/images/Sinners1.jpg" },
        { img: "/images/superman.jpg" },
        { img: "/images/unnamed.jpg" },
      ],
    },
    {
      title: "Malayalam Movies",
      items: [
        { img: "/images/thalavara.webp" },
        { img: "/images/aadujeevitham.jpg" },
        { img: "/images/falimy.webp" },
        { img: "/images/joseph.jpg" },
        { img: "/images/kalki.webp" },
        { img: "/images/marco.webp" },
        { img: "/images/supersaranya.jpeg" },
        { img: "/images/thudarum.jpg" },
      ],
    },
    {
      title: "Bollywood Movies",
      items: [
        { img: "/images/badass.jpg" },
        { img: "/images/bramastra.jpg" },
        { img: "/images/kabhil.jpg" },
        { img: "/images/kabir.jpg" },
        { img: "/images/kahani.jpg" },
        { img: "/images/police.jpg" },
        { img: "/images/raees.jpg" },
        { img: "/images/saiyaara.jpg" },
      ],
    },
  ];

  return (
    <>
      <div className="hero-container">
        {/* NAVBAR */}
        <div className="navbar">
          <div className="nav-left">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
              alt="Netflix"
              className="netflix-logo"
            />
            <ul className="nav-links">
              <li>Home</li>
              <li>Shows</li>
              <li>Movies</li>
              <li>Games</li>
              <li>New & Popular</li>
              <li>My List</li>
              <li>Browse by Languages</li>
            </ul>
          </div>
          <div className="nav-right">
            <span className="nav-icon">🔍</span>
            <span>Children</span>
            <span className="nav-icon">🔔</span>
            <div className="nav-profile"></div>
          </div>
        </div>

        {/* BACKGROUND VIDEO */}
        <div className="hero-video">
          <video
            src={videoFile}
            autoPlay
            loop
            muted
            playsInline
            className="bg-video"
          />
        </div>

        <div className="hero-overlay"></div>

        {/* HERO TEXT */}
        <div className="hero-content">
          <h3 className="hero-tag">NETFLIX</h3>
          <h1 className="hero-title">
            STRANGER <br /> THINGS
          </h1>

          <div className="hero-buttons">
            <button className="btn play-btn">▶ Play</button>
            <button className="btn info-btn">ℹ More Info</button>
          </div>
        </div>

        {/* AGE + SOUND */}
        <div className="hero-rating">
          <button className="sound-btn">🔊</button>
          <span className="age-badge">U/A 16+</span>
        </div>
      </div>

      {/* MOVIE ROWS */}
      <div className="netflix-container">
        {data.map((row, index) => (
          <div key={index} className="row-section">
            <h2 className="row-title">{row.title}</h2>

            <div className="row-wrapper">
              {/* LEFT BUTTON */}
              <button
                className="scroll-btn left"
                onClick={(e) => {
                  e.target.nextSibling.scrollBy({ left: -300, behavior: "smooth" });
                }}
              >
                ‹
              </button>

              {/* MOVIE CARDS */}
              <div className="row-cards">
                {row.items.map((item, i) => (
                  <Link to="/choose" key={i} className="card-link">
                    <div
                      className="card"
                      onMouseEnter={() => setHoverItem(i)}
                      onMouseLeave={() => setHoverItem(null)}
                    >
                      <img src={item.img} alt="movie" className="movie-img" />
                      {hoverItem === i && (
                        <div className="hover-box">
                          <button className="play-btn">▶</button>
                          <button className="add-btn">＋</button>
                          <button className="like-btn">👍</button>
                        </div>
                      )}
                    </div>
                  </Link>
                ))}
              </div>

              {/* RIGHT BUTTON */}
              <button
                className="scroll-btn right"
                onClick={(e) => {
                  e.target.previousSibling.scrollBy({ left: 300, behavior: "smooth" });
                }}
              >
                ›
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* FOOTER */}
      <div className="footer">
        <div className="footer-icons">
          <i className="fab fa-facebook"></i>
          <i className="fab fa-instagram"></i>
          <i className="fab fa-twitter"></i>
          <i className="fab fa-youtube"></i>
        </div>

        <div className="footer-links">
          <ul>
            <li>Audio Description</li>
            <li>Investor Relations</li>
            <li>Legal Notices</li>
          </ul>

          <ul>
            <li>Help Centre</li>
            <li>Jobs</li>
            <li>Cookie Preferences</li>
          </ul>

          <ul>
            <li>Gift Cards</li>
            <li>Terms of Use</li>
            <li>Corporate Information</li>
          </ul>

          <ul>
            <li>Media Centre</li>
            <li>Privacy</li>
            <li>Contact Us</li>
          </ul>
        </div>

        <p className="footer-copy">© 1997-2025 Netflix, Inc.</p>
      </div>
    </>
  );
};

export default Netflix_MoviesList;


