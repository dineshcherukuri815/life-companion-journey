import React from 'react';
import './Page.css';

function Internships() {
  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <span className="page-emoji">💼</span>
          <h1>Internships</h1>
          <p>Your first step into the professional world - exciting times ahead!</p>
        </div>

        <div className="content-grid">
          <div className="card">
            <h3>🔍 Finding Opportunities</h3>
            <ul>
              <li>Company career pages and job boards</li>
              <li>University career centers</li>
              <li>Professional networking events</li>
              <li>LinkedIn and social media outreach</li>
            </ul>
          </div>

          <div className="card">
            <h3>📄 Application Essentials</h3>
            <ul>
              <li>Crafting a compelling resume</li>
              <li>Writing personalized cover letters</li>
              <li>Building a professional portfolio</li>
              <li>Preparing for interviews</li>
            </ul>
          </div>

          <div className="card">
            <h3>🏢 Making the Most of It</h3>
            <ul>
              <li>Setting clear learning goals</li>
              <li>Building relationships with colleagues</li>
              <li>Asking thoughtful questions</li>
              <li>Taking on meaningful projects</li>
            </ul>
          </div>

          <div className="card">
            <h3>🌟 Standing Out</h3>
            <ul>
              <li>Show initiative and enthusiasm</li>
              <li>Document your achievements</li>
              <li>Seek feedback regularly</li>
              <li>Network within the organization</li>
            </ul>
          </div>
        </div>

        <div className="next-step">
          <h2>Ready to launch your career?</h2>
          <p>Time to transition from intern to full-time professional</p>
          <a href="/employment" className="next-btn">
            Start Your Career 🚀
          </a>
        </div>
      </div>
    </div>
  );
}

export default Internships;
