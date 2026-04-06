import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/about.css';

function About() {
  const teamMembers = [
    {
      name: 'Sarah Johnson',
      role: 'CEO & Founder',
      initials: 'SJ'
    },
    {
      name: 'Michael Chen',
      role: 'Lead Designer',
      initials: 'MC'
    },
    {
      name: 'Emily Davis',
      role: 'Head of Product',
      initials: 'ED'
    }
  ];

  const features = [
    {
      title: 'Easy to Use',
      description: 'Our intuitive interface makes resume building simple and stress-free.',
      icon: '🎯'
    },
    {
      title: 'Modern Templates',
      description: 'Choose from a variety of professionally designed templates.',
      icon: '✨'
    },
    {
      title: 'Fast Download',
      description: 'Export your resume in multiple formats instantly.',
      icon: '⚡'
    }
  ];

  return (
    <div className="about-page">
      <Navbar />

      <section className="about-hero">
        <div className="about-hero-content">
          <h1>About Resume Builder</h1>
          <p>Helping you create professional resumes easily</p>
        </div>
        <div className="about-hero-illustration">
          <div className="illustration-box">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z" stroke="#b8a76a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M14 2V8H20" stroke="#b8a76a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M16 13H8" stroke="#b8a76a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M16 17H8" stroke="#b8a76a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M10 9H8" stroke="#b8a76a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </section>

      <section className="about-mission">
        <div className="mission-container">
          <div className="mission-text">
            <h2>Our Mission</h2>
            <p>
              We believe everyone deserves a chance to land their dream job. 
              Our mission is to make professional resume creation accessible to everyone, 
              regardless of their design skills or experience. We strive to empower job 
              seekers with tools that help them showcase their true potential and stand out 
              in today's competitive job market.
            </p>
            <p>
              With our easy-to-use platform, users can create stunning, ATS-friendly 
              resumes in minutes, not hours. We continuously update our templates and 
              features based on industry trends and employer expectations.
            </p>
          </div>
          <div className="mission-image">
            <div className="image-placeholder">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 11L12 14L22 4" stroke="#b8a76a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M21 12V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H16" stroke="#b8a76a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section className="about-features">
        <h2>Why Choose Us</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div className="feature-card" key={index}>
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="about-team">
        <h2>Our Team</h2>
        <p className="team-subtitle">Meet the people behind Resume Builder</p>
        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <div className="team-card" key={index}>
              <div className="member-image">
                <span className="member-initials">{member.initials}</span>
              </div>
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default About;
