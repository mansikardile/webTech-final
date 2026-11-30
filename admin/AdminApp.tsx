import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@/shared/ThemeContext';
import { AdminPage } from './pages/AdminPage';

/**
 * Dedicated Advocate Admin Application
 * Completely isolated from public user-facing styles and components.
 */
export const AdminApp: React.FC = () => {
  return (
    <ThemeProvider>
      <div className="admin-portal-root min-h-screen font-sans">
        <Routes>
          <Route path="/" element={<AdminPage />} />
          <Route path="/*" element={<AdminPage />} />
        </Routes>
      </div>
    </ThemeProvider>
  );
};

export default AdminApp;
