import React, { useState, useEffect } from 'react';
import { Toaster } from '@/components/ui/sonner';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Pricing from './components/Pricing';
import PaymentSection from './components/PaymentSection';
import PaymentForm from './components/PaymentForm';
import Footer from './components/Footer';
import AdminDashboard from './components/AdminDashboard';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [isAdmin, setIsAdmin] = useState(false);

  // Simple toggle for demo purposes, in production this would be handled by auth
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'A') {
        setIsAdmin(!isAdmin);
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isAdmin]);

  return (
    <div className="min-h-screen bg-[#020617] text-slate-50 selection:bg-red-500/30 selection:text-red-200 overflow-x-hidden font-sans">
      <AnimatePresence mode="wait">
        {isAdmin ? (
          <motion.div
            key="admin"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <AdminDashboard onExit={() => setIsAdmin(false)} />
          </motion.div>
        ) : (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <Navbar />
            <main>
              <Hero />
              <Pricing />
              <div id="payment-gate" className="relative py-24 bg-gradient-to-b from-[#020617] via-[#050b1d] to-[#020617]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
                  <PaymentSection />
                  <PaymentForm />
                </div>
              </div>
            </main>
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
      <Toaster position="top-center" richColors />
    </div>
  );
}

export default App;