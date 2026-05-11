import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Percent, Calculator, GraduationCap, BookOpen, ArrowRight, TrendingUp } from 'lucide-react';
import './Dashboard.css';

const quotes = [
  { text: "Education is the passport to the future, for tomorrow belongs to those who prepare for it today.", author: "Malcolm X" },
  { text: "The beautiful thing about learning is that no one can take it away from you.", author: "B.B. King" },
  { text: "Success is the sum of small efforts, repeated day in and day out.", author: "Robert Collier" },
  { text: "Don't let what you cannot do interfere with what you can do.", author: "John Wooden" },
  { text: "The expert in anything was once a beginner.", author: "Helen Hayes" },
  { text: "There are no shortcuts to any place worth going.", author: "Beverly Sills" },
  { text: "Strive for progress, not perfection.", author: "Unknown" },
  { text: "You don't have to be great to start, but you have to start to be great.", author: "Zig Ziglar" }
];

const actionCards = [
  {
    id: 'percent',
    title: 'Percentage Calculator',
    description: 'Calculate your exact percentage and grade from your total marks.',
    icon: Percent,
    path: '/percentage',
    color: 'var(--primary)'
  },
  {
    id: 'marks',
    title: 'Marks Calculator',
    description: 'Add multiple subjects to calculate your total and average score.',
    icon: Calculator,
    path: '/marks',
    color: 'var(--secondary)'
  },
  {
    id: 'cgpa',
    title: 'CGPA Calculator',
    description: 'Convert your grade points to CGPA and equivalent percentage.',
    icon: GraduationCap,
    path: '/cgpa',
    color: '#0ea5e9' // sky-500
  },
  {
    id: 'sgpa',
    title: 'SGPA Calculator',
    description: 'Calculate your semester GPA with subject credits and grades.',
    icon: BookOpen,
    path: '/sgpa',
    color: '#ec4899' // pink-500
  }
];

export const Dashboard = () => {
  const navigate = useNavigate();
  const [quote, setQuote] = useState(quotes[0]);

  useEffect(() => {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    setQuote(randomQuote);
  }, []);

  return (
    <div className="dashboard animate-fade-in">
      <header className="dashboard-header">
        <div>
          <h1 className="welcome-title">Welcome back, Student! 👋</h1>
          <p className="welcome-subtitle">Track your academic progress and calculate your results easily.</p>
        </div>
      </header>

      <section className="quote-section glass-card">
        <TrendingUp size={24} className="quote-icon" />
        <blockquote className="quote-text">
          "{quote.text}"
        </blockquote>
        <p className="quote-author">— {quote.author}</p>
      </section>

      <h2 className="section-title">Quick Actions</h2>
      
      <div className="action-grid">
        {actionCards.map((card) => (
          <div 
            key={card.id} 
            className="action-card glass-card"
            onClick={() => navigate(card.path)}
          >
            <div className="card-icon-wrapper" style={{ background: `${card.color}20`, color: card.color }}>
              <card.icon size={28} />
            </div>
            <h3 className="card-title">{card.title}</h3>
            <p className="card-desc">{card.description}</p>
            <div className="card-footer">
              <span className="card-link" style={{ color: card.color }}>Calculate now</span>
              <ArrowRight size={16} color={card.color} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
