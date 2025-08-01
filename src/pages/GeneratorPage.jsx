import React from 'react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import FormBuilder from '../components/FormBuilder';
import { WandSparkles } from 'lucide-react';
import './GeneratorPage.css';

export default function GeneratorPage() {
  const [theme, setTheme] = React.useState('light');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="generator-container">
      <nav className="navbar" >
        <Link to="/" className="nav-logo"><WandSparkles size={24} color="#6666cc" /> FolioForge</Link>
      </nav>
      <h2 className="generator-title">Create Your Portfolio</h2>
      <p className="generator-subtitle">
        Fill out your details below to generate a live preview.
      </p>

      <div className="generator-grid">
        <div className="generator-box">
          <FormBuilder />
        </div>
      </div>
    </div>
  );
}
