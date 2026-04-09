import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import ServicesPage from './pages/ServicesPage';
import ContactPage from './pages/ContactPage';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function AppLayout() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/"         element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/contact"  element={<ContactPage />} />
          {/* 404 fallback */}
          <Route path="*" element={
            <div style={{ textAlign:'center', padding:'6rem 2rem', color:'var(--gray-500)' }}>
              <div style={{ fontSize:'3rem', marginBottom:'1rem' }}>🔍</div>
              <h2 style={{ fontSize:'1.4rem', color:'var(--gray-700)', marginBottom:'0.5rem' }}>الصفحة غير موجودة</h2>
              <p>الصفحة التي تبحث عنها غير متوفرة</p>
              <a href="/" style={{ color:'var(--green-800)', fontWeight:700, marginTop:'1rem', display:'inline-block' }}>
                العودة للرئيسية
              </a>
            </div>
          } />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
