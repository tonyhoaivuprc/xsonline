
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/Home';
import SimulatedDrawPage from './pages/SimulatedDrawPage';
import AdminPage from './pages/Admin';
import { Region } from './types';

// Simple Region Page Template
const RegionPage: React.FC<{ region: Region }> = ({ region }) => {
  return <HomePage />; // For this demo, we use Home as the base for all regions
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/mien-bac" element={<RegionPage region={Region.NORTH} />} />
        <Route path="/mien-trung" element={<RegionPage region={Region.CENTRAL} />} />
        <Route path="/mien-nam" element={<RegionPage region={Region.SOUTH} />} />
        <Route path="/quay-thu" element={<SimulatedDrawPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
