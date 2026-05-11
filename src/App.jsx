import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { PercentageCalculator } from './pages/PercentageCalculator';
import { MarksCalculator } from './pages/MarksCalculator';
import { CgpaCalculator } from './pages/CgpaCalculator';
import { SgpaCalculator } from './pages/SgpaCalculator';
import { Settings } from './pages/Settings';
import './index.css';



function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="percentage" element={<PercentageCalculator />} />
          <Route path="marks" element={<MarksCalculator />} />
          <Route path="cgpa" element={<CgpaCalculator />} />
          <Route path="sgpa" element={<SgpaCalculator />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
