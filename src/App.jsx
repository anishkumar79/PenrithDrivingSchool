import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import CopyrightPopup from './components/CopyrightPopup';
import { ScrollProgressBar } from './components/MotionPrimitives';
import HomePage from './pages/HomePage';
import LessonsPage from './pages/LessonsPage';
import PricesPage from './pages/PricesPage';
import AreasPage from './pages/AreasPage';
import FaqPage from './pages/FaqPage';
import TechnologyPartnerPage from './pages/TechnologyPartnerPage';

function ScrollHandler() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      requestAnimationFrame(() => {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <CopyrightPopup />
      <ScrollProgressBar />
      <ScrollHandler />
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/lessons" element={<LessonsPage />} />
        <Route path="/areas" element={<AreasPage />} />
        <Route path="/prices" element={<PricesPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/technology-partner" element={<TechnologyPartnerPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>

      <Footer />
      <Chatbot />
    </BrowserRouter>
  );
}
