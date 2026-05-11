import React, { useMemo } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import './MarksCalculator.css';

export const MarksCalculator = () => {
  const [subjects, setSubjects] = useLocalStorage('edumarks_marks_subjects', [
    { id: Date.now().toString(), name: 'Subject 1', max: '100', obtained: '' },
    { id: (Date.now() + 1).toString(), name: 'Subject 2', max: '100', obtained: '' }
  ]);

  const addSubject = () => {
    setSubjects([...subjects, { 
      id: Date.now().toString(), 
      name: `Subject ${subjects.length + 1}`, 
      max: '100', 
      obtained: '' 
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
      { id: Date.now().toString(), name: 'Subject 1', max: '100', obtained: '' },
      { id: (Date.now() + 1).toString(), name: 'Subject 2', max: '100', obtained: '' }
    ]);
  };

  const summary = useMemo(() => {
    let totalMax = 0;
    let totalObtained = 0;

    subjects.forEach(sub => {
      const max = parseFloat(sub.max) || 0;
      const obtained = parseFloat(sub.obtained) || 0;
      totalMax += max;
      totalObtained += Math.min(obtained, max); // Cap obtained at max
    });

    const percentage = totalMax > 0 ? (totalObtained / totalMax) * 100 : 0;

    let grade = 'F';
    if (percentage >= 90) grade = 'A+';
    else if (percentage >= 80) grade = 'A';
    else if (percentage >= 70) grade = 'B+';
    else if (percentage >= 60) grade = 'B';
    else if (percentage >= 50) grade = 'C';
    else if (percentage >= 40) grade = 'D';

    return {
      totalMax,
      totalObtained,
      percentage: percentage.toFixed(2),
      grade
    };
  }, [subjects]);

  return (
    <div className="marks-container animate-fade-in">
      <div className="calc-header">
        <h1 className="calc-title">Subject-wise Marks Calculator</h1>
        <p className="calc-desc">Add multiple subjects to calculate your total and average score.</p>
      </div>

      <div className="marks-grid">
        <div className="marks-table-section glass-card">
          <div className="table-header-flex">
            <h2 className="section-title">Subjects</h2>
            <button className="btn-primary-sm" onClick={addSubject}>
              <Plus size={16} /> Add Subject
            </button>
          </div>

          <div className="table-container">
            <table className="marks-table">
              <thead>
                <tr>
                  <th>Subject Name</th>
                  <th>Max Marks</th>
                  <th>Obtained</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {subjects.map((sub, index) => (
                  <tr key={sub.id}>
                    <td>
                      <input 
                        type="text" 
                        className="table-input"
                        value={sub.name}
                        onChange={(e) => updateSubject(sub.id, 'name', e.target.value)}
                        placeholder={`Subject ${index + 1}`}
                      />
                    </td>
                    <td>
                      <input 
                        type="number" 
                        className="table-input"
                        value={sub.max}
                        onChange={(e) => updateSubject(sub.id, 'max', e.target.value)}
                        placeholder="100"
                      />
                    </td>
                    <td>
                      <input 
                        type="number" 
                        className="table-input"
                        value={sub.obtained}
                        onChange={(e) => updateSubject(sub.id, 'obtained', e.target.value)}
                        placeholder="0"
                      />
                    </td>
                    <td>
                      <button 
                        className="btn-icon-danger"
                        onClick={() => removeSubject(sub.id)}
                        disabled={subjects.length <= 1}
                        title="Remove Subject"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="marks-summary-section glass-card">
          <h2 className="section-title">Summary</h2>
          
          <div className="summary-stats">
            <div className="stat-card">
              <span className="stat-label">Total Max Marks</span>
              <span className="stat-value">{summary.totalMax}</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">Total Obtained</span>
              <span className="stat-value text-primary">{summary.totalObtained}</span>
            </div>
          </div>

          <div className="final-result-card">
            <div className="final-percentage">
              <span className="label">Overall Percentage</span>
              <span className="value gradient-text">{summary.percentage}%</span>
            </div>
            <div className="final-grade">
              <span className="label">Grade</span>
              <span className="value">{summary.grade}</span>
            </div>
          </div>

          <button className="btn-secondary full-width mt-4" onClick={resetAll}>
            Reset All
          </button>
        </div>
      </div>
    </div>
  );
};
