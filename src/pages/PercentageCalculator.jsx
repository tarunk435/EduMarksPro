import React, { useState, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import './PercentageCalculator.css';

export const PercentageCalculator = () => {
  const [mode, setMode] = useState('findPercentage');
  const [total, setTotal] = useLocalStorage('edumarks_totalMarks', '');
  const [obtained, setObtained] = useLocalStorage('edumarks_obtainedMarks', '');
  const [percentageTarget, setPercentageTarget] = useLocalStorage('edumarks_percentageTarget', '');
  const result = useMemo(() => {
    if (mode === 'findPercentage') {
      if (!total || !obtained) return null;
      
      const totalNum = parseFloat(total);
      const obtainedNum = parseFloat(obtained);
      
      if (isNaN(totalNum) || isNaN(obtainedNum)) {
        return { error: 'Please enter valid numbers' };
      }
      
      if (totalNum <= 0) {
        return { error: 'Total marks must be greater than 0' };
      }
      
      if (obtainedNum < 0) {
        return { error: 'Obtained marks cannot be negative' };
      }
      
      if (obtainedNum > totalNum) {
        return { error: 'Obtained marks cannot exceed total marks' };
      }
      
      const percentage = (obtainedNum / totalNum) * 100;
      
      let grade = 'F';
      let gradeColor = '#ef4444'; 
      
      if (percentage >= 90) { grade = 'A+'; gradeColor = '#10b981'; } 
      else if (percentage >= 80) { grade = 'A'; gradeColor = '#10b981'; }
      else if (percentage >= 70) { grade = 'B+'; gradeColor = '#3b82f6'; } 
      else if (percentage >= 60) { grade = 'B'; gradeColor = '#3b82f6'; }
      else if (percentage >= 50) { grade = 'C'; gradeColor = '#f59e0b'; } 
      else if (percentage >= 40) { grade = 'D'; gradeColor = '#f59e0b'; }
      
      return {
        percentage: percentage.toFixed(2),
        grade,
        gradeColor,
        displayValue: `${percentage.toFixed(2)}%`,
        detailLabel: 'Grade',
        detailValue: grade
      };
    } else {
      if (!total || !percentageTarget) return null;

      const totalNum = parseFloat(total);
      const targetNum = parseFloat(percentageTarget);

      if (isNaN(totalNum) || isNaN(targetNum)) {
        return { error: 'Please enter valid numbers' };
      }

      if (totalNum <= 0) {
        return { error: 'Total marks must be greater than 0' };
      }

      if (targetNum < 0 || targetNum > 100) {
        return { error: 'Percentage must be between 0 and 100' };
      }

      const obtainedRequired = (totalNum * targetNum) / 100;

      return {
        percentage: targetNum,
        gradeColor: 'var(--primary)',
        displayValue: obtainedRequired.toFixed(2),
        detailLabel: 'Required/Obtained Marks',
        detailValue: obtainedRequired.toFixed(2)
      };
    }
  }, [mode, total, obtained, percentageTarget]);

  const handleReset = () => {
    setTotal('');
    setObtained('');
    setPercentageTarget('');
  };

  return (
    <div className="calc-container animate-fade-in">
      <div className="calc-header">
        <h1 className="calc-title">Percentage Calculator</h1>
        <p className="calc-desc">Calculate percentage from marks or find required marks from percentage.</p>
      </div>

      <div className="mode-toggle">
        <button 
          className={mode === 'findPercentage' ? 'active' : ''} 
          onClick={() => setMode('findPercentage')}
        >
          Find Percentage
        </button>
        <button 
          className={mode === 'findMarks' ? 'active' : ''} 
          onClick={() => setMode('findMarks')}
        >
          Find Marks
        </button>
      </div>

      <div className="calc-grid">
        <div className="calc-input-section glass-card">
          <h2 className="section-title">Enter Details</h2>
          
          <div className="input-group mt-4">
            <input 
              type="number" 
              className="input-field" 
              placeholder=" "
              value={total}
              onChange={(e) => setTotal(e.target.value)}
              id="total-marks"
            />
            <label className="input-label" htmlFor="total-marks">Total Max Marks</label>
          </div>
          
          {mode === 'findPercentage' ? (
            <div className="input-group">
              <input 
                type="number" 
                className="input-field" 
                placeholder=" "
                value={obtained}
                onChange={(e) => setObtained(e.target.value)}
                id="obtained-marks"
              />
              <label className="input-label" htmlFor="obtained-marks">Obtained Marks</label>
            </div>
          ) : (
            <div className="input-group">
              <input 
                type="number" 
                className="input-field" 
                placeholder=" "
                value={percentageTarget}
                onChange={(e) => setPercentageTarget(e.target.value)}
                id="target-percentage"
              />
              <label className="input-label" htmlFor="target-percentage">Target/Obtained Percentage (%)</label>
            </div>
          )}

          {result?.error && <div className="error-message animate-fade-in">{result.error}</div>}

          <div className="action-buttons">
            <button className="btn-secondary" onClick={handleReset}>Reset</button>
          </div>
        </div>

        <div className="calc-result-section glass-card">
          <h2 className="section-title">Result Summary</h2>
          
          <div className="result-display">
            <div className="result-circle" style={{ 
              background: (result && !result.error) ? `conic-gradient(${result.gradeColor} ${result.percentage}%, var(--glass-border) 0)` : 'var(--glass-border)'
            }}>
              <div className="inner-circle">
                <span className="percentage-text">
                  {(result && !result.error) ? result.displayValue : (mode === 'findPercentage' ? '0%' : '0')}
                </span>
              </div>
            </div>
            
            <div className="result-details">
              <div className="detail-item">
                <span className="detail-label">{(result && !result.error) ? result.detailLabel : (mode === 'findPercentage' ? 'Grade' : 'Required/Obtained Marks')}</span>
                <span className="detail-value" style={{ color: (result && !result.error) ? result.gradeColor : 'var(--text-main)' }}>
                  {(result && !result.error) ? result.detailValue : '-'}
                </span>
              </div>
            </div>
          </div>
          
          <div className="progress-bar-container">
            <div className="progress-labels">
              <span>0%</span>
              <span>100%</span>
            </div>
            <div className="progress-track">
              <div 
                className="progress-fill" 
                style={{ 
                  width: (result && !result.error) ? `${result.percentage}%` : '0%',
                  backgroundColor: (result && !result.error) ? result.gradeColor : 'transparent'
                }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
