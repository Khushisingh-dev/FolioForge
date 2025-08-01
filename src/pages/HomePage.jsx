import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Zap, Palette, Code2, WandSparkles, Lightbulb, Rocket, Award, Menu } from 'lucide-react';

export default function HomePage() {
 
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    AOS.init({ duration: 1000, once: true });
  }, []);

 

  return (
    <div className="home-wrapper">
     <nav className="navbar">
  <Link to="/" className="nav-logo">
    <WandSparkles size={24} color="#6666cc" /> FolioForge
  </Link>

  <input type="checkbox" id="menu-toggle" className="menu-toggle" />
  <label htmlFor="menu-toggle" className="hamburger">&#9776;</label>

  <div className="navbar-right">
    <a href="#features" className="nav-link">Features</a>
    <a href="#testimonials" className="nav-link">Testimonials</a>
  </div>

  <div className="mobile-menu">
    <a href="#features" className="mobile-link">Features</a>
    <a href="#testimonials" className="mobile-link">Testimonials</a>
  </div>
</nav>


      <div className="home-container">
        <div className="hero-section" data-aos="fade-up">
          <h1 className="home-title">
            Create Your Perfect Portfolio,<br />
            <span className="highlight">Powered by FolioForge</span>
          </h1>
          <p className="home-subtitle">
            Instantly generate a professional developer portfolio — <br />
            without writing a single line of code.
          </p>
          <Link to="/generate">
            <button className="home-button">Get Started for Free</button>
          </Link>
        </div>

        <div id="features" className="features-section" data-aos="fade-up">
          <h2><Award size={32} color='#4A90E2' className='section-icon' /> Why Choose FolioForge?</h2>
          <p className="features-subtitle">
            Designed for developers who want a standout portfolio — effortlessly.
          </p>
          <div className="feature-boxes">
            <div className="feature-box" data-aos="zoom-in" data-aos-delay="100">
              <div className="feature-icon"><Zap size={30} color="#6c63ff" /></div>
              <h3 className="feature-title">Fast & Easy</h3>
              <p className="feature-text">
                Just fill in a form, preview your site live, and publish instantly — no coding needed.
              </p>
            </div>

            <div className="feature-box" data-aos="zoom-in" data-aos-delay="200">
              <div className="feature-icon"><Palette size={30} color="#ff6b81" /></div>
              <h3 className="feature-title">Customizable Templates</h3>
              <p className="feature-text">
                Choose from beautiful, modern templates to match your style and stand out.
              </p>
            </div>

            <div className="feature-box" data-aos="zoom-in" data-aos-delay="300">
              <div className="feature-icon"><Code2 size={30} color="#00b894" /></div>
              <h3 className="feature-title">Developer-Focused</h3>
              <p className="feature-text">
                Add GitHub, LinkedIn, featured projects, tech stack, and more — all in one place.
              </p>
            </div>
          </div>
        </div>

        <div id="testimonials" className="testimonial-section" data-aos="fade-up">
          <h2><Lightbulb size={32} color='#6666cc' className='section-icon'/> Why Developers Love FolioForge</h2>
          <p className="testimonial-subtitle">
            Join thousands of devs who built their dream portfolios with zero effort.
          </p>

          <div className="testimonial-cards">
            <div className="testimonial-card" data-aos="fade-right" data-aos-delay="100">
              <p className="testimonial-text">
                “Within 10 minutes I had a clean, professional portfolio ready to send to recruiters.”
              </p>
              <span className="testimonial-name">— Aditi, Frontend Developer</span>
            </div>

            <div className="testimonial-card" data-aos="fade-up" data-aos-delay="200">
              <p className="testimonial-text">
                “I didn’t know how to code a site, but FolioForge made it easy and beautiful.”
              </p>
              <span className="testimonial-name">— Raj, Computer Science Student</span>
            </div>

            <div className="testimonial-card" data-aos="fade-left" data-aos-delay="300">
              <p className="testimonial-text">
                “It felt like magic. Just entered my information and boom — perfect portfolio!”
              </p>
              <span className="testimonial-name">— Aman, React.js Enthusiast</span>
            </div>
          </div>
        </div>

        <div className="cta-section" data-aos="zoom-in-up">
          <h3><Rocket size={32} color='#ff6b81' className='section-icon'/> Ready to launch your career?</h3>
          <p>Create your portfolio in just a few clicks. It’s free and open to all.</p>

          <Link to="/generate">
            <button className="home-button">Build My Portfolio</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

