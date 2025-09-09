import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <h1>Welcome to Your Journey</h1>
          <p>From student to professional - we're here to guide you every step of the way</p>
          <div className="journey-preview">
            <div className="journey-card">
              <span className="card-emoji">🎓</span>
              <h3>Student</h3>
              <p>Starting your academic journey</p>
            </div>
            <div className="arrow">→</div>
            <div className="journey-card">
              <span className="card-emoji">📚</span>
              <h3>Learning</h3>
              <p>Building skills & knowledge</p>
            </div>
            <div className="arrow">→</div>
            <div className="journey-card">
              <span className="card-emoji">💼</span>
              <h3>Internships</h3>
              <p>Gaining real experience</p>
            </div>
            <div className="arrow">→</div>
            <div className="journey-card">
              <span className="card-emoji">🚀</span>
              <h3>Employment</h3>
              <p>Launching your career</p>
            </div>
          </div>
          <Link to="/student" className="start-btn">
            Start Your Journey 🌟
          </Link>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2>Why Choose Fynally?</h2>
          <div className="feature-grid">
            <div className="feature">
              <span className="feature-emoji">🎯</span>
              <h3>Personalized Guidance</h3>
              <p>Tailored advice for your unique journey</p>
            </div>
            <div className="feature">
              <span className="feature-emoji">🌱</span>
              <h3>Continuous Growth</h3>
              <p>Learn and develop at every stage</p>
            </div>
            <div className="feature">
              <span className="feature-emoji">🤝</span>
              <h3>Community Support</h3>
              <p>Connect with peers and mentors</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
