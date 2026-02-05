import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Home from './pages/Home';
import EmployeeManagement from './pages/EmployeeManagement';
import UserManagement from './pages/UserManagement';
import SystemSettings from './pages/SystemSettings';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Home />} />
        <Route path="/employee" element={<EmployeeManagement />} />
        <Route path="/user" element={<UserManagement />} />
        <Route path="/system" element={<SystemSettings />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
