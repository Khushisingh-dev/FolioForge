import React, { useContext, useEffect, useState } from "react";
import { PortfolioContext } from "../context/PortfolioContext";
import { ThemeContext } from "../context/ThemeContext";
import AOS from "aos";
import "aos/dist/aos.css";

import {
  Mail,
  Github,
  Linkedin,
  Send,
  Instagram,
  User,
  GraduationCap,
  BadgeCheck,
  FolderCode,
} from "lucide-react";
import "./TemplateOne.css";

export default function TemplateOne() {
  const { portfolioData } = useContext(PortfolioContext);
  const { theme } = useContext(ThemeContext);
  const [menuOpen, setMenuOpen] = useState(false);


  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    AOS.init({ duration: 1000, once: true });
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleResumeClick = () => {
    if (!portfolioData?.resume) {
      alert("No resume uploaded!");
      return;
    }

    if (portfolioData.resume.startsWith("data:")) {
      const newTab = window.open();
      if (newTab) {
        newTab.document.write(
          `<iframe src="${portfolioData.resume}" width="100%" height="100%" style="border:none;"></iframe>`
        );
        newTab.document.title = "Resume";
      }
    } else {
      window.open(portfolioData.resume, "_blank");
    }
  };

  const themeLabelMap = {
    default: "Default",
    "modern-classic": "Modern Classic",
    neoglow: "NeoGlow",
    codecraft: "CodeCraft",
    foliomint: "FolioMint",
  };

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };


  return (
    <div className={`template-one ${theme}`}>
      <nav className="template-navbar" data-aos="fade-down">
  <div className="template-navbar-container">
    <div className="template-navbar-left">
      {portfolioData?.name || "Your Name"}
    </div>

    <div
      className={`hamburger-icon ${menuOpen ? "open" : ""}`}
      onClick={toggleMenu}
    >
      <div className="bar"></div>
      <div className="bar"></div>
      <div className="bar"></div>
    </div>
  </div>

  <div className={`template-navbar-right ${menuOpen ? "open" : ""}`}>
    <button onClick={() => { handleResumeClick(); setMenuOpen(false); }}>
      Resume
    </button>
    <button onClick={() => { scrollToSection("about"); setMenuOpen(false); }}>
      About
    </button>
    <button onClick={() => { scrollToSection("education"); setMenuOpen(false); }}>
      Education
    </button>
    <button onClick={() => { scrollToSection("skills"); setMenuOpen(false); }}>
      Skills
    </button>
    <button onClick={() => { scrollToSection("projects"); setMenuOpen(false); }}>
      Projects
    </button>
  </div>
</nav>


      {/* Hero Section */}
      <header id="home" className="template-hero-section" data-aos="fade-up">
        <h1>Hey, I'm {portfolioData?.name || "Your Name"}</h1>
        <p className="para1">
          {portfolioData?.subheading || "Your professional tagline goes here"}
        </p>
        <p className="para2">
          {portfolioData?.description || "Short Description"}
        </p>
      </header>

      {/* About */}
      <section id="about" className="template-about-section" data-aos="fade-right">
        <div className="template-about-text">
          <h2>
            <User className="section-icon" />
            About Me
          </h2>
          <p>{portfolioData?.about || "Write something about yourself..."}</p>
        </div>
        {portfolioData?.profileImage && (
          <img
            src={portfolioData.profileImage}
            alt="Profile"
            className="profile-image"
            data-aos="zoom-in-left"
          />
        )}
      </section>

      {/* Education */}
      <section id="education" className="template-education-section" data-aos="fade-up">
        <h2>
          <GraduationCap className="section-icon" />
          Education
        </h2>
        <div className="template-education-cards">
          {(portfolioData?.education || []).map((edu, idx) => (
            <div
              key={idx}
              className="template-education-card"
              data-aos="fade-up"
              data-aos-delay={idx * 100}
            >
              <h3>{edu.institution || "Institution Name"}</h3>
              <p>{edu.degree || "Degree"}</p>
              <p>{edu.year || "Year"}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="template-skills-section" data-aos="fade-up">
        <h2>
          <BadgeCheck className="section-icon" />
          Skills
        </h2>
        {portfolioData?.skills ? (
          <div className="template-skills-list">
            {portfolioData.skills.split(",").map((skill, idx) => (
              <span
                key={idx}
                className="skill-pill"
                data-aos="zoom-in"
                data-aos-delay={idx * 75}
              >
                {skill.trim()}
              </span>
            ))}
          </div>
        ) : (
          <p>Write your skills comma separated like: HTML, CSS, React...</p>
        )}
      </section>

      {/* Projects */}
      <section id="projects" className="template-projects-section" data-aos="fade-up">
        <h2>
          <FolderCode className="section-icon" />
          Projects
        </h2>
        <div className="template-project-cards">
          {(portfolioData?.projects || []).map((project, index) => (
            <div
              className="template-project-card"
              key={index}
              data-aos="flip-up"
              data-aos-delay={index * 150}
            >
              <h3>{project.title || "Project Title"}</h3>
              <p>{project.description || "Project description..."}</p>
              {project.link && (
                <a href={project.link} target="_blank" rel="noreferrer">
                  View Project
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="template-contact-section" data-aos="zoom-in">
        <h2>
          <Mail className="section-icon" />
          Get In Touch
        </h2>
        <div className="template-contact-card">
          <form
            className="template-contact-form"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Message submitted!");
            }}
          >
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" required></textarea>
            <button type="submit">
              Send Message <Send size={16} style={{ marginLeft: "8px" }} />
            </button>
          </form>

          <div className="template-social-icons" data-aos="fade-left">
            {portfolioData?.github && (
              <a href={portfolioData.github} target="_blank" rel="noreferrer">
                <Github />
              </a>
            )}
            {portfolioData?.linkedin && (
              <a href={portfolioData.linkedin} target="_blank" rel="noreferrer">
                <Linkedin />
              </a>
            )}
            {portfolioData?.instagram && (
              <a href={portfolioData.instagram} target="_blank" rel="noreferrer">
                <Instagram />
              </a>
            )}
            {portfolioData?.email && (
              <a href={`mailto:${portfolioData.email}`}>
                <Mail />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="template-footer" data-aos="fade-up">
        <p>
          © {new Date().getFullYear()} FolioForge. All rights reserved. <br />
          Theme: {themeLabelMap[theme] || "Unknown"}
        </p>
      </footer>
    </div>
  );
}
