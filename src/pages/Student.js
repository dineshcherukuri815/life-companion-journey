import React from 'react';
import './Page.css';

function Student() {
  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <span className="page-emoji">🎓</span>
          <h1>Student Resources</h1>
          <p>Starting your educational journey? You're in the right place!</p>
        </div>

        <div className="content-grid">
          <div className="card">
            <h3>📝 Study Tips</h3>
            <ul>
              <li>Create a study schedule that works for you</li>
              <li>Find your ideal study environment</li>
              <li>Use active learning techniques</li>
              <li>Take regular breaks to stay fresh</li>
            </ul>
          </div>

          <div className="card">
            <h3>🏫 Academic Resources</h3>
            <ul>
              <li>Library databases and research tools</li>
              <li>Study groups and peer support</li>
              <li>Office hours with professors</li>
              <li>Academic writing centers</li>
            </ul>
          </div>

          <div className="card">
            <h3>💰 Financial Planning</h3>
            <ul>
              <li>Scholarship opportunities</li>
              <li>Student loan guidance</li>
              <li>Part-time job strategies</li>
              <li>Budgeting for college life</li>
            </ul>
          </div>

          <div className="card">
            <h3>🎯 Goal Setting</h3>
            <ul>
              <li>Define your academic goals</li>
              <li>Choose the right major</li>
              <li>Plan your course sequence</li>
              <li>Explore career possibilities</li>
            </ul>
          </div>
        </div>

        <div className="next-step">
          <h2>Ready to grow your skills?</h2>
          <p>Time to explore learning opportunities beyond the classroom</p>
          <a href="/learning" className="next-btn">
            Continue to Learning 📚
          </a>
        </div>
      </div>
    </div>
  );
}

export default Student;
