import React from 'react';
import './Page.css';

function Learning() {
  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <span className="page-emoji">📚</span>
          <h1>Learning & Skills</h1>
          <p>Time to build the skills that will shape your future!</p>
        </div>

        <div className="content-grid">
          <div className="card">
            <h3>💻 Tech Skills</h3>
            <ul>
              <li>Programming languages (Python, JavaScript)</li>
              <li>Web development fundamentals</li>
              <li>Data analysis and visualization</li>
              <li>Digital marketing basics</li>
            </ul>
          </div>

          <div className="card">
            <h3>🗣️ Soft Skills</h3>
            <ul>
              <li>Communication and presentation</li>
              <li>Leadership and teamwork</li>
              <li>Problem-solving strategies</li>
              <li>Time management mastery</li>
            </ul>
          </div>

          <div className="card">
            <h3>🎨 Creative Skills</h3>
            <ul>
              <li>Design thinking principles</li>
              <li>Content creation tools</li>
              <li>Photography and video editing</li>
              <li>Writing and storytelling</li>
            </ul>
          </div>

          <div className="card">
            <h3>📈 Business Skills</h3>
            <ul>
              <li>Project management basics</li>
              <li>Financial literacy</li>
              <li>Entrepreneurship mindset</li>
              <li>Market research techniques</li>
            </ul>
          </div>
        </div>

        <div className="next-step">
          <h2>Ready for real-world experience?</h2>
          <p>It's time to apply your skills in a professional setting</p>
          <a href="/internships" className="next-btn">
            Explore Internships 💼
          </a>
        </div>
      </div>
    </div>
  );
}

export default Learning;
