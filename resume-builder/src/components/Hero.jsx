import { Link } from 'react-router-dom';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h1>Create a resume to land your next job</h1>
          <p>Build professional resumes easily and get hired faster.</p>
          <Link to="/templates" className="hero-cta-btn">Create Resume</Link>
        </div>
        
        <div className="hero-visual">
          <div className="resume-card card-1">
            <div className="resume-sidebar"></div>
            <div className="resume-body">
              <div className="resume-line title"></div>
              <div className="resume-line name"></div>
              <div className="resume-line subtitle"></div>
              <div className="resume-line"></div>
              <div className="resume-line"></div>
              <div className="resume-section">
                <div className="resume-line section-title"></div>
                <div className="resume-line"></div>
                <div className="resume-line"></div>
              </div>
            </div>
          </div>
          
          <div className="resume-card card-2">
            <div className="resume-sidebar"></div>
            <div className="resume-body">
              <div className="resume-line title"></div>
              <div className="resume-line name"></div>
              <div className="resume-line subtitle"></div>
              <div className="resume-line"></div>
              <div className="resume-line"></div>
              <div className="resume-section">
                <div className="resume-line section-title"></div>
                <div className="resume-line"></div>
                <div className="resume-line"></div>
              </div>
            </div>
          </div>
          
          <div className="resume-card card-3">
            <div className="resume-sidebar"></div>
            <div className="resume-body">
              <div className="resume-line title"></div>
              <div className="resume-line name"></div>
              <div className="resume-line subtitle"></div>
              <div className="resume-line"></div>
              <div className="resume-line"></div>
              <div className="resume-section">
                <div className="resume-line section-title"></div>
                <div className="resume-line"></div>
                <div className="resume-line"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
