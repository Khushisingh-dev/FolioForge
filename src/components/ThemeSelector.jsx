import React, { useContext, useRef, useEffect } from 'react';
import './ThemeSelector.css';
import { ThemeContext } from '../context/ThemeContext';

export default function ThemeSelector() {
  const { theme, changeTheme, themes } = useContext(ThemeContext);
  const dropdownRef = useRef(null);
  const [open, setOpen] = React.useState(false);

  const labelMap = {
    default: 'Default (No Styling)',
    'modern-classic': 'Modern Classic',
    neoglow: 'NeoGlow',
    codecraft: 'CodeCraft',
    foliomint: 'FolioMint'
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="theme-dropdown" ref={dropdownRef}>
      <button
        className="preview-btn theme-btn"
        onClick={() => setOpen(!open)}
      >
        Select Theme
      </button>

      {open && (
        <div className="theme-menu" data-aos="fade-down">
          {themes.map((t) => (
            <div
              key={t}
              className={`theme-option ${theme === t ? 'selected' : ''}`}
              onClick={() => {
                changeTheme(t);
                setOpen(false);
              }}
            >
              {labelMap[t]}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
