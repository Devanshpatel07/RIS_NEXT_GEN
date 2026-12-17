import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation, useNavigationType } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Courses from './pages/Courses';
import CourseDetail from './pages/CourseDetail';
import NonItZeroToHero from './pages/NonItZeroToHero';
import MissionRis from './pages/MissionRis';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import PaymentSuccess from './pages/PaymentSuccess';
import PaymentFailure from './pages/PaymentFailure';
import About from './pages/About';
import Careers from './pages/Careers';
import Contact from './pages/Contact';
import LMSPortal from './pages/LMSPortal';
import DatabaseLearning from './pages/DatabaseLearning';
import PlatformArchitecture from './pages/PlatformArchitecture';
import NotFound from './pages/NotFound';
import EnrollModal from './components/EnrollModal';
import CourseDetailModal from './components/CourseDetailModal';
import LoginModal from './components/LoginModal';

// Handles scrolling cleanly on route navigation without breaking mobile browser Back behavior
function ScrollToTop({ onRouteChange }) {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (onRouteChange) {
      onRouteChange();
    }

    if (hash) {
      const timer = setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
      return () => clearTimeout(timer);
    }

    // On normal forward navigation (PUSH/REPLACE), reset scroll to top immediately.
    // On POP (mobile/browser Back button), scroll cleanly without trapping smooth animation.
    if (navigationType !== 'POP') {
      window.scrollTo(0, 0);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, navigationType, onRouteChange]);

  return null;
}

export default function App() {
  const [isEnrollOpen, setIsEnrollOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);

  const handleCloseAllModals = React.useCallback(() => {
    setIsEnrollOpen(false);
    setIsDetailOpen(false);
    setIsLoginOpen(false);
  }, []);

  const handleOpenEnroll = (course = null) => {
    setSelectedCourse(course);
    setIsEnrollOpen(true);
  };

  const handleViewDetails = (course) => {
    setSelectedCourse(course);
    setIsDetailOpen(true);
  };

  const handleOpenLogin = () => {
    setIsLoginOpen(true);
  };

  const handleOpenCounselor = () => {
    setIsEnrollOpen(true);
  };

  return (
    <CartProvider>
      <div className="flex flex-col min-h-screen bg-white text-[#0A1A33] overflow-x-hidden w-full max-w-full">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-[#0B3A8C] focus:text-white focus:font-bold focus:shadow-lg"
        >
          Skip to main content
        </a>

        <ScrollToTop onRouteChange={handleCloseAllModals} />

        <Navbar
          onOpenEnroll={() => handleOpenEnroll()}
          onOpenLogin={handleOpenLogin}
          onOpenCounselor={handleOpenCounselor}
        />

        <main id="main-content" className="flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  onOpenEnroll={handleOpenEnroll}
                  onOpenCounselor={handleOpenCounselor}
                  onViewDetails={handleViewDetails}
                />
              }
            />
            <Route
              path="/courses"
              element={
                <Courses
                  onOpenEnroll={handleOpenEnroll}
                  onOpenCounselor={handleOpenCounselor}
                  onViewDetails={handleViewDetails}
                />
              }
            />
            <Route
              path="/courses/:slug"
              element={<CourseDetail onOpenEnroll={handleOpenEnroll} />}
            />
            <Route path="/non-it-zero-to-hero" element={<NonItZeroToHero />} />
            <Route path="/non-it-course" element={<NonItZeroToHero />} />
            <Route path="/mission-ris" element={<MissionRis />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/payment/success" element={<PaymentSuccess />} />
            <Route path="/payment/failure" element={<PaymentFailure />} />
            <Route
              path="/about"
              element={
                <About
                  onOpenEnroll={handleOpenEnroll}
                  onOpenCounselor={handleOpenCounselor}
                />
              }
            />
            <Route path="/careers" element={<Careers />} />
            <Route
              path="/contact"
              element={
                <Contact
                  onOpenEnroll={handleOpenEnroll}
                  onOpenCounselor={handleOpenCounselor}
                />
              }
            />
            <Route path="/lms" element={<LMSPortal onOpenEnroll={handleOpenEnroll} />} />
            <Route path="/database" element={<DatabaseLearning />} />
            <Route path="/architecture" element={<PlatformArchitecture />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />

        <EnrollModal
          isOpen={isEnrollOpen}
          onClose={() => setIsEnrollOpen(false)}
          selectedCourse={selectedCourse}
        />

        <CourseDetailModal
          isOpen={isDetailOpen}
          onClose={() => setIsDetailOpen(false)}
          course={selectedCourse}
          onEnroll={(c) => handleOpenEnroll(c)}
        />

        <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
      </div>
    </CartProvider>
  );
}
