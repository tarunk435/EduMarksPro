
import { useTheme } from '../context/ThemeContext';
import { Moon, Sun, Trash2 } from 'lucide-react';
import './Settings.css';

export const Settings = () => {
  const { theme, toggleTheme } = useTheme();

  const handleClearData = () => {
    if (window.confirm("Are you sure you want to clear all locally saved calculation history?")) {
      localStorage.removeItem('edumarks_totalMarks');
      localStorage.removeItem('edumarks_obtainedMarks');
      localStorage.removeItem('edumarks_marks_subjects');
      localStorage.removeItem('edumarks_cgpa_semesters');
      localStorage.removeItem('edumarks_sgpa_subjects');
      
      // Dispatch a generic storage event to notify hooks to reset to their initial values
      // Note: standard storage events only fire between different windows, so we just reload.
      window.location.reload();
    }
  };

  return (
    <div className="settings-container animate-fade-in">
      <div className="calc-header">
        <h1 className="calc-title">Settings</h1>
        <p className="calc-desc">Customize your experience and manage your data.</p>
      </div>

      <div className="settings-grid">
        <div className="settings-section glass-card">
          <h2 className="section-title">Appearance</h2>
          
          <div className="setting-item mt-4">
            <div className="setting-info">
              <h3>Theme Preference</h3>
              <p>Toggle between Light and Dark mode for the application.</p>
            </div>
            
            <button className="theme-toggle-btn" onClick={toggleTheme}>
              {theme === 'light' ? (
                <><Moon size={20} /> Dark Mode</>
              ) : (
                <><Sun size={20} /> Light Mode</>
              )}
            </button>
          </div>
        </div>

        <div className="settings-section glass-card">
          <h2 className="section-title">Data Management</h2>
          
          <div className="setting-item mt-4">
            <div className="setting-info">
              <h3>Clear Local Data</h3>
              <p>Remove all saved subjects, semesters, and calculation history from this browser.</p>
            </div>
            
            <button className="btn-icon-danger flex-btn" onClick={handleClearData}>
              <Trash2 size={20} /> Clear Data
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
