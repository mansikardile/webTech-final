import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { UserApp } from '@/user/UserApp';
import { AdminApp } from '@/admin/AdminApp';

// Scroll to top on route navigation
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* Dedicated Admin Portal (Root: /admin/) */}
        <Route path="/admin/*" element={<AdminApp />} />

        {/* Dedicated Client / User Portal (Root: /user/) */}
        <Route path="/*" element={<UserApp />} />
      </Routes>
    </BrowserRouter>
  );
}
