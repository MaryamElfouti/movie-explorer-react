import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-tag">WELCOME TO MOVIE EXPLORER</span>

          <h1>
            Every Movie
            <br />
            Tells a <span>Story.</span>
          </h1>

          <p>
            Discover amazing films, explore new worlds,
            and find your next favorite story.
          </p>

          <Link to="/popular" className="explore-button">
            Explore Movies
          </Link>
        </div>
      </section>

      <section className="welcome-section">
        <h2>Your next movie night starts here.</h2>
        <p>
          Browse popular movies and discover the highest-rated films.
        </p>
      </section>
    </div>
  );
}

export default Home;