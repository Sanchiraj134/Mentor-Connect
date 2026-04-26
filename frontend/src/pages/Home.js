import React from "react";
import './Home.css';

function Home(){
  return(
    <div className="home-container">
      <div className="left-section">
        <h1 className="title">Mentor Connect</h1>
        <h2 className="subtitle">
  Connect with mentors for career guidance and skill development.
</h2>

<p className="description">
  Book one-on-one sessions with experienced mentors and grow your skills faster.
</p>

<div className="buttons">
  <button className="Register">Get Started</button>
</div>
        <h3 className="available">24hr Available</h3>
        <div className="combo-boxes">
          <div className="combo">
            <p><strong>Jenny Wilson</strong><br/>Writing & Listening<br/>70rp/hour</p>
          </div>
          <div className="combo">
            <p><strong>Jane Copper</strong><br/>Meditation & Yoga<br/>100rp/hour</p>
          </div>
        </div>
      </div>
      
      <div className="right-section">
        <div className="mentor-grid">
          <div className="mentor-card">
            <img src="/images/jane.jpg" alt="Jane Cooper" className="mentor-photo" />
            <p className="mentor-name">Jane Cooper</p>
          </div>
          <div className="mentor-card">
            <img src="/images/wade.jpg" alt="Wade Warren" className="mentor-photo" />
            <p className="mentor-name">Wade Warren</p>
          </div>
          <div className="mentor-card">
            <img src="/images/brooklyn.jpg" alt="Brooklyn Simmons" className="mentor-photo" />
            <p className="mentor-name">Brooklyn Simmons</p>
          </div>
          <div className="mentor-card">
            <img src="/images/jenny.jpg" alt="Jenny Wilson" className="mentor-photo" />
            <p className="mentor-name">Jenny Wilson</p>
          </div>
          <div className="mentor-card">
            <img src="/images/savannah.jpg.jpeg" alt="Savannah Nguyen" className="mentor-photo" />
            <p className="mentor-name">Savannah Nguyen</p>
          </div>
          <div className="mentor-card">
            <img src="/images/bessi.jpg" alt="Bessie Cooper" className="mentor-photo" />
            <p className="mentor-name">Bessie Cooper</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
