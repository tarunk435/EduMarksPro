import React, { useMemo } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import './CgpaCalculator.css';

export const CgpaCalculator = () => {
  const [mode, setMode] = React.useState('calculateCgpa');
  const [semesters, setSemesters] = useLocalStorage('edumarks_cgpa_semesters', [
    { id: Date.now().toString(), name: 'Semester 1', gpa: '' },
    { id: (Date.now() + 1).toString(), name: 'Semester 2', gpa: '' }
  ]);
  const [percentageInput, setPercentageInput] = useLocalStorage('edumarks_cgpa_percentage', '');

  const addSemester = () => {
    setSemesters([...semesters, { 
      id: Date.now().toString(), 
      name: `Semester ${semesters.length + 1}`, 
      gpa: '' 
    }]);
  };

  const removeSemester = (id) => {
    if (semesters.length > 1) {
      setSemesters(semesters.filter(s => s.id !== id));
    }
  };

  const updateSemester = (id, value) => {
    setSemesters(semesters.map(s => s.id === id ? { ...s, gpa: value } : s));
  };

  const resetAll = () => {
    setSemesters([
      { id: Date.now().toString(), name: 'Semester 1', gpa: '' },
      { id: (Date.now() + 1).toString(), name: 'Semester 2', gpa: '' }
    ]);
    setPercentageInput('');
  };

  const result = useMemo(() => {
    if (mode === 'calculateCgpa') {
      let totalGpa = 0;
      let validCount = 0;

      semesters.forEach(sem => {
        const gpa = parseFloat(sem.gpa);
        if (!isNaN(gpa) && gpa > 0 && gpa <= 10) {
          totalGpa += gpa;
          validCount++;
        }
      });

      const cgpa = validCount > 0 ? (totalGpa / validCount) : 0;
      const percentage = cgpa * 9.5;

      return {
        cgpa: cgpa.toFixed(2),
        percentage: percentage.toFixed(2),
        validCount
      };
    } else {
      const perc = parseFloat(percentageInput);
      if (isNaN(perc) || perc < 0 || perc > 100) {
        return { cgpa: '0.00', percentage: '0.00', validCount: 0 };
      }
      const cgpa = perc / 9.5;
      return {
        cgpa: Math.min(cgpa, 10).toFixed(2),
        percentage: perc.toFixed(2),
        validCount: 1
      };
    }
  }, [mode, semesters, percentageInput]);

  return (
    <div className="cgpa-container animate-fade-in">
      <div className="calc-header">
        <h1 className="calc-title">CGPA Calculator</h1>
        <p className="calc-desc">Calculate CGPA from semesters or convert Percentage back to CGPA.</p>
      </div>

      <div className="mode-toggle">
        <button 
          className={mode === 'calculateCgpa' ? 'active' : ''} 
          onClick={() => setMode('calculateCgpa')}
        >
          From Semesters
        </button>
        <button 
          className={mode === 'fromPercentage' ? 'active' : ''} 
          onClick={() => setMode('fromPercentage')}
        >
          From Percentage
        </button>
      </div>

      <div className="cgpa-grid">
        <div className="cgpa-input-section glass-card">
          {mode === 'calculateCgpa' ? (
            <>
              <div className="header-flex">
                <h2 className="section-title">Semester Grades</h2>
                <button className="btn-primary-sm" onClick={addSemester}>
                  <Plus size={16} /> Add Semester
                </button>
              </div>

              <div className="semester-list">
                {semesters.map((sem, index) => (
                  <div key={sem.id} className="semester-item">
                    <span className="semester-label">Sem {index + 1}</span>
                    <input 
                      type="number" 
                      className="table-input"
                      value={sem.gpa}
                      onChange={(e) => updateSemester(sem.id, e.target.value)}
                      placeholder="e.g. 8.5"
                      step="0.01"
                      min="0"
                      max="10"
                    />
                    <button 
                      className="btn-icon-danger"
                      onClick={() => removeSemester(sem.id)}
                      disabled={semesters.length <= 1}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <h2 className="section-title">Enter Percentage</h2>
              <div className="input-group mt-4">
                <input 
                  type="number" 
                  className="input-field" 
                  placeholder=" "
                  value={percentageInput}
                  onChange={(e) => setPercentageInput(e.target.value)}
                  id="cgpa-percentage"
                  min="0"
                  max="100"
                />
                <label className="input-label" htmlFor="cgpa-percentage">Percentage (%)</label>
              </div>
            </>
          )}
        </div>

        <div className="cgpa-result-section glass-card">
          <h2 className="section-title">Overall Result</h2>
          
          <div className="cgpa-circles">
            <div className="result-circle-large" style={{ 
              background: `conic-gradient(#0ea5e9 ${(result.cgpa / 10) * 100}%, var(--glass-border) 0)` 
            }}>
              <div className="inner-circle-large">
                <span className="label">CGPA</span>
                <span className="value text-primary">{result.cgpa}</span>
              </div>
            </div>
            
            <div className="result-circle-large" style={{ 
              background: `conic-gradient(#ec4899 ${result.percentage}%, var(--glass-border) 0)` 
            }}>
              <div className="inner-circle-large">
                <span className="label">Percentage</span>
                <span className="value" style={{ color: '#ec4899' }}>{result.percentage}%</span>
              </div>
            </div>
          </div>

          <div className="info-alert mt-4">
            <p><strong>Note:</strong> Equivalent percentage is calculated using the standard formula (CGPA × 9.5).</p>
          </div>

          <button className="btn-secondary full-width mt-4" onClick={resetAll}>
            Reset Calculator
          </button>
        </div>
      </div>
    </div>
  );
};
