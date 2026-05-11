import React, { useMemo } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import './SgpaCalculator.css';

export const SgpaCalculator = () => {
  const [mode, setMode] = React.useState('calculateSgpa');
  const [subjects, setSubjects] = useLocalStorage('edumarks_sgpa_subjects', [
    { id: Date.now().toString(), name: 'Mathematics', credits: '4', gradePoint: '' },
    { id: (Date.now() + 1).toString(), name: 'Physics', credits: '3', gradePoint: '' }
  ]);
  const [percentageInput, setPercentageInput] = useLocalStorage('edumarks_sgpa_percentage', '');

  const addSubject = () => {
    setSubjects([...subjects, { 
      id: Date.now().toString(), 
      name: `Subject ${subjects.length + 1}`, 
      credits: '3', 
      gradePoint: '' 
    }]);
  };

  const removeSubject = (id) => {
    if (subjects.length > 1) {
      setSubjects(subjects.filter(s => s.id !== id));
    }
  };

  const updateSubject = (id, field, value) => {
    setSubjects(subjects.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const resetAll = () => {
    setSubjects([
      { id: Date.now().toString(), name: 'Mathematics', credits: '4', gradePoint: '' },
      { id: (Date.now() + 1).toString(), name: 'Physics', credits: '3', gradePoint: '' }
    ]);
    setPercentageInput('');
  };

  const result = useMemo(() => {
    if (mode === 'calculateSgpa') {
      let totalCredits = 0;
      let totalCreditPoints = 0;

      subjects.forEach(sub => {
        const credits = parseFloat(sub.credits) || 0;
        const gradePoint = parseFloat(sub.gradePoint);

        if (!isNaN(gradePoint) && gradePoint >= 0 && gradePoint <= 10) {
          totalCredits += credits;
          totalCreditPoints += (credits * gradePoint);
        }
      });

      const sgpa = totalCredits > 0 ? (totalCreditPoints / totalCredits) : 0;

      return {
        sgpa: sgpa.toFixed(2),
        totalCredits,
        totalCreditPoints: totalCreditPoints.toFixed(2)
      };
    } else {
      const perc = parseFloat(percentageInput);
      if (isNaN(perc) || perc < 0 || perc > 100) {
        return { sgpa: '0.00', totalCredits: '-', totalCreditPoints: '-' };
      }
      const sgpa = perc / 9.5;
      return {
        sgpa: Math.min(sgpa, 10).toFixed(2),
        totalCredits: '-',
        totalCreditPoints: '-'
      };
    }
  }, [mode, subjects, percentageInput]);

  return (
    <div className="sgpa-container animate-fade-in">
      <div className="calc-header">
        <h1 className="calc-title">SGPA Calculator</h1>
        <p className="calc-desc">Calculate SGPA from subjects or convert Percentage back to SGPA.</p>
      </div>

      <div className="mode-toggle">
        <button 
          className={mode === 'calculateSgpa' ? 'active' : ''} 
          onClick={() => setMode('calculateSgpa')}
        >
          From Subjects
        </button>
        <button 
          className={mode === 'fromPercentage' ? 'active' : ''} 
          onClick={() => setMode('fromPercentage')}
        >
          From Percentage
        </button>
      </div>

      <div className="sgpa-grid">
        <div className="sgpa-table-section glass-card">
          {mode === 'calculateSgpa' ? (
            <>
              <div className="table-header-flex">
                <h2 className="section-title">Subjects Breakdown</h2>
                <button className="btn-primary-sm" onClick={addSubject}>
                  <Plus size={16} /> Add Subject
                </button>
              </div>

              <div className="table-container">
                <table className="marks-table">
                  <thead>
                    <tr>
                      <th>Subject</th>
                      <th>Credits</th>
                      <th>Grade Point (0-10)</th>
                      <th>Total</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {subjects.map((sub) => {
                      const credits = parseFloat(sub.credits) || 0;
                      const gradePoint = parseFloat(sub.gradePoint) || 0;
                      const total = (credits * gradePoint).toFixed(2);
                      
                      return (
                        <tr key={sub.id}>
                          <td>
                            <input 
                              type="text" 
                              className="table-input"
                              value={sub.name}
                              onChange={(e) => updateSubject(sub.id, 'name', e.target.value)}
                            />
                          </td>
                          <td>
                            <input 
                              type="number" 
                              className="table-input"
                              value={sub.credits}
                              onChange={(e) => updateSubject(sub.id, 'credits', e.target.value)}
                              min="0"
                            />
                          </td>
                          <td>
                            <input 
                              type="number" 
                              className="table-input"
                              value={sub.gradePoint}
                              onChange={(e) => updateSubject(sub.id, 'gradePoint', e.target.value)}
                              placeholder="e.g. 9"
                              max="10"
                              min="0"
                            />
                          </td>
                          <td className="computed-cell">
                            {total > 0 ? total : '-'}
                          </td>
                          <td>
                            <button 
                              className="btn-icon-danger"
                              onClick={() => removeSubject(sub.id)}
                              disabled={subjects.length <= 1}
                            >
                              <Trash2 size={18} />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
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
                  id="sgpa-percentage"
                  min="0"
                  max="100"
                />
                <label className="input-label" htmlFor="sgpa-percentage">Percentage (%)</label>
              </div>
            </>
          )}
        </div>

        <div className="sgpa-summary-section glass-card">
          <h2 className="section-title">Semester Summary</h2>
          
          <div className="summary-stats">
            <div className="stat-card">
              <span className="stat-label">Total Credits</span>
              <span className="stat-value">{result.totalCredits}</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">Total Credit Points</span>
              <span className="stat-value text-primary">{result.totalCreditPoints}</span>
            </div>
          </div>

          <div className="final-result-card" style={{ marginTop: '2rem' }}>
            <div className="final-percentage">
              <span className="label">Final SGPA</span>
              <span className="value gradient-text" style={{ fontSize: '4.5rem' }}>{result.sgpa}</span>
            </div>
          </div>

          <button className="btn-secondary full-width mt-4" onClick={resetAll}>
            Reset Calculator
          </button>
        </div>
      </div>
    </div>
  );
};
