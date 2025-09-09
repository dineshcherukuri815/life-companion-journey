import React from 'react';
import './Page.css';

function Employment() {
  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <span className="page-emoji">🚀</span>
          <h1>Employment</h1>
          <p>Congratulations! You've made it - now let's build an amazing career!</p>
        </div>

        <div className="content-grid">
          <div className="card">
            <h3>🎯 Job Search Strategy</h3>
            <ul>
              <li>Define your ideal role and company</li>
              <li>Optimize your LinkedIn profile</li>
              <li>Network with industry professionals</li>
              <li>Apply strategically, not just broadly</li>
            </ul>
          </div>

          <div className="card">
            <h3>💼 Interview Success</h3>
            <ul>
              <li>Research the company thoroughly</li>
              <li>Practice common interview questions</li>
              <li>Prepare your own thoughtful questions</li>
              <li>Follow up professionally</li>
            </ul>
          </div>

          <div className="card">
            <h3>📈 Career Growth</h3>
            <ul>
              <li>Set clear professional goals</li>
              <li>Continuously update your skills</li>
              <li>Build a professional network</li>
              <li>Seek mentorship opportunities</li>
            </ul>
          </div>

          <div className="card">
            <h3>⚖️ Work-Life Balance</h3>
            <ul>
              <li>Establish healthy boundaries</li>
              <li>Manage stress effectively</li>
              <li>Pursue personal interests</li>
              <li>Maintain relationships outside work</li>
            </ul>
          </div>
        </div>

        <div className="celebration">
          <h2>🎉 You Did It!</h2>
          <p>You've completed the journey from student to professional. The adventure continues - keep growing, learning, and achieving your dreams!</p>
          <div className="achievement-badge">
            <span className="badge-emoji">🏆</span>
            <p>Career Journey Complete</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Employment;
