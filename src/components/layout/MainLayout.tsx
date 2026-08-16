import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ToastContainer } from '../common/ToastContainer';
import { BookingModal } from '../common/BookingModal';

export const MainLayout: React.FC = () => {
  const location = useLocation();

  // Scroll to top on route change
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-slate-900 selection:text-white font-sans antialiased">
      {/* Top Main Navigation */}
      <Navbar />

      {/* Main Page Body */}
      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>

      {/* Universal Booking Checkout Modal */}
      <BookingModal />

      {/* Toast Feedback Notification Container */}
      <ToastContainer />

      {/* Site Footer */}
      <Footer />
    </div>
  );
};
