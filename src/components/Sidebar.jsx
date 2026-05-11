import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Percent, Calculator, GraduationCap, BookOpen, Settings } from 'lucide-react';
import './Sidebar.css';

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/percentage', label: 'Percentage', icon: Percent },
  { path: '/marks', label: 'Marks Calc', icon: Calculator },
  { path: '/cgpa', label: 'CGPA Calc', icon: GraduationCap },
  { path: '/sgpa', label: 'SGPA Calc', icon: BookOpen },
  { path: '/settings', label: 'Settings', icon: Settings },
];

export const Sidebar = () => {
  return (
    <aside className="sidebar glass-card">
      <div className="sidebar-header">
        <div className="logo-icon">
          <img src="/logo.png" alt="EduMarks Pro Logo" style={{ width: '40px', height: '40px', borderRadius: '10px', objectFit: 'cover' }} />
        </div>
        <h1 className="logo-text">EduMarks Pro</h1>
      </div>
      
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink 
            key={item.path} 
            to={item.path} 
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <item.icon size={20} className="nav-icon" />
            <span className="nav-label">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <p className="footer-text">© 2026 EduMarks</p>
      </div>
    </aside>
  );
};
