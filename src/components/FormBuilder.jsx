import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PortfolioContext } from '../context/PortfolioContext';
import ThemeSelector from '../components/ThemeSelector';
import './FormBuilder.css';
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function FormBuilder() {
  const navigate = useNavigate();
  const [theme, setTheme] = useState('light');
  const [selectedFileName, setSelectedFileName] = useState('');
  const [selectedResume, setSelectedResume] = useState('');

  const {
    portfolioData,
    updateField,
    updateProject,
    addProject,
    updateEducation,
    addEducation
  } = useContext(PortfolioContext);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    AOS.init({ duration: 800, once: true });
  }, []);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateField('profileImage', reader.result);
        setSelectedFileName(file.name);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleResumeUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateField('resume', reader.result);
        setSelectedResume(file.name);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="form-builder" data-aos="fade-in">
      <div className="form-builder-inner">
        {/* Header */}
        <div className="form-header" data-aos="fade-down">
          <div className="theme-selector wrapper">
            <ThemeSelector selectedTheme={theme} onChange={setTheme} />
          </div>
          <h3>Enter Your Portfolio Details</h3>
          <button className="preview-btn" onClick={() => navigate('/preview')}>
            Show Preview
          </button>
        </div>

        {/* Name & Subheading */}
        <div className="form-row">
          <div className="form-group">
            <label>Your Name</label>
            <input
              type="text"
              value={portfolioData.name}
              onChange={(e) => updateField('name', e.target.value)}
              placeholder="Enter your name"
            />
          </div>
          <div className="form-group">
            <label>Sub heading</label>
            <input
              type="text"
              value={portfolioData.subheading}
              onChange={(e) => updateField('subheading', e.target.value)}
              placeholder="Enter Sub heading"
            />
          </div>
        </div>

        {/* Description & Profile Image */}
        <div className="form-row">
          <div className="form-group">
            <label>Description</label>
            <input
              type="text"
              value={portfolioData.description}
              onChange={(e) => updateField('description', e.target.value)}
              placeholder="Enter description"
            />
          </div>
          <div className="form-group">
            <label htmlFor="profileImage">Upload Profile Image</label>
            <div
              className="custom-file-input"
              onClick={() => document.getElementById('profileImage').click()}
            >
              {selectedFileName || 'Choose file'}
            </div>
            <input
              type="file"
              accept="image/*"
              id="profileImage"
              onChange={handleImageUpload}
              className="hidden-file-input"
            />
          </div>
        </div>

        {/* About Section */}
        <div className="form-group" data-aos="fade-up" data-aos-delay="200">
          <label>About You</label>
          <textarea
            value={portfolioData.about}
            onChange={(e) => updateField('about', e.target.value)}
            placeholder="Write something about yourself..."
          />
        </div>

        {/* Education */}
        <div className="form-group" data-aos="fade-up">
          <label>Education</label>
          {portfolioData.education.map((edu, index) => (
            <div key={index} className="education-fields" data-aos="fade-up" data-aos-delay={index * 100}>
              <h4>Education {index + 1}</h4>
              <input
                type="text"
                placeholder="Institution Name"
                value={edu.institution}
                onChange={(e) => updateEducation(index, 'institution', e.target.value)}
              />
              <input
                type="text"
                placeholder="Degree"
                value={edu.degree}
                onChange={(e) => updateEducation(index, 'degree', e.target.value)}
              />
              <input
                type="text"
                placeholder="Year"
                value={edu.year}
                onChange={(e) => updateEducation(index, 'year', e.target.value)}
              />
              <button
                type="button"
                className="remove-btn"
                onClick={() =>
                  updateField(
                    'education',
                    portfolioData.education.filter((_, i) => i !== index)
                  )
                }
              >
                Remove
              </button>
            </div>
          ))}
          <button type="button" onClick={addEducation} className="add-btn" data-aos="fade-up" data-aos-delay="200">
            Add Another Education
          </button>
        </div>

        {/* Skills */}
        <div className="form-group" data-aos="fade-up">
          <label>Skills (comma separated)</label>
          <input
            type="text"
            value={portfolioData.skills}
            onChange={(e) => updateField('skills', e.target.value)}
            placeholder="e.g. React, CSS, Node.js"
          />
        </div>

        {/* Projects */}
        <div className="form-group" data-aos="fade-up">
          <label>Projects</label>
          {portfolioData.projects.map((project, index) => (
            <div key={index} className="project-fields" data-aos="zoom-in-up" data-aos-delay={index * 100}>
              <h4>Project {index + 1}</h4>
              <input
                type="text"
                placeholder="Project Title"
                value={project.title}
                onChange={(e) => updateProject(index, 'title', e.target.value)}
              />
              <input
                placeholder="Project Description"
                value={project.description}
                onChange={(e) => updateProject(index, 'description', e.target.value)}
              />
              <input
                type="text"
                placeholder="Project Link"
                value={project.link}
                onChange={(e) => updateProject(index, 'link', e.target.value)}
              />
              <button
                type="button"
                className="remove-btn"
                onClick={() =>
                  updateField(
                    'projects',
                    portfolioData.projects.filter((_, i) => i !== index)
                  )
                }
              >
                Remove
              </button>
            </div>
          ))}
          <button type="button" onClick={addProject} className="add-btn" data-aos="fade-up" data-aos-delay="200">
            Add Another Project
          </button>
        </div>

        {/* Contact */}
        <div className="form-row" data-aos="fade-up">
          <div className="form-group">
            <label>Your Email</label>
            <input
              type="email"
              value={portfolioData.email}
              onChange={(e) => updateField('email', e.target.value)}
              placeholder="Enter E-mail"
            />
          </div>
          <div className="form-group">
            <label>GitHub Link</label>
            <input
              type="text"
              value={portfolioData.github}
              onChange={(e) => updateField('github', e.target.value)}
              placeholder="Enter GitHub link"
            />
          </div>
        </div>

        <div className="form-row" data-aos="fade-up">
          <div className="form-group">
            <label>LinkedIn Link</label>
            <input
              type="text"
              value={portfolioData.linkedin}
              onChange={(e) => updateField('linkedin', e.target.value)}
              placeholder="Enter LinkedIn link"
            />
          </div>
          <div className="form-group">
            <label>Instagram Link</label>
            <input
              type="text"
              value={portfolioData.instagram}
              onChange={(e) => updateField('instagram', e.target.value)}
              placeholder="Enter Instagram link"
            />
          </div>
        </div>

        {/* Resume Upload */}
        <div className="form-group" data-aos="fade-up">
          <label htmlFor="resume">Upload Resume</label>
          <div
            className="custom-file-input"
            onClick={() => document.getElementById('resume').click()}
          >
            {selectedResume || 'Choose file'}
          </div>
          <input
            type="file"
            accept="application/pdf"
            id="resume"
            onChange={handleResumeUpload}
            className="hidden-file-input"
          />
        </div>
      </div>
    </div>
  );
}
