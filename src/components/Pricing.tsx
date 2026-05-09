import React from 'react';
import { motion } from 'framer-motion';
import { Check, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Pricing = () => {
  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-4">Elevate Your Trading</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Choose the ultimate package designed for traders who want to win consistently.
          </p>
        </div>

        <div className="max-w-lg mx-auto">
          <motion.div
            whileHover={{ y: -10 }}
            className="relative p-1 rounded-3xl bg-gradient-to-b from-blue-500 via-red-500 to-blue-500 shadow-2xl"
          >
            <div className="bg-[#0f172a] rounded-[22px] p-10 relative overflow-hidden">
              <div className="absolute top-6 right-6">
                <Star className="w-8 h-8 text-yellow-500 fill-yellow-500 animate-pulse" />
              </div>
              
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">Lifetime Access</h3>
                <p className="text-slate-400 text-sm">The complete Forex Mastery Experience</p>
              </div>

              <div className="mb-8">
                <div className="flex items-baseline">
                  <span className="text-6xl font-extrabold text-white tracking-tight">$99</span>
                  <span className="ml-2 text-slate-400 font-medium">USD</span>
                </div>
                <div className="mt-2 inline-block px-3 py-1 rounded-full bg-red-500/20 text-red-400 text-xs font-bold uppercase tracking-wider">
                  One-Time Payment
                </div>
              </div>

              <ul className="space-y-4 mb-10">
                {[
                  "Private Telegram Channel Access",
                  "Daily High-Accuracy Signals",
                  "Weekly Mentorship Sessions",
                  "Institutional Market Insights",
                  "24/7 Dedicated Support",
                  "Lifetime Updates & Resources"
                ].map((feature, idx) => (
                  <li key={idx} className="flex items-center text-slate-300">
                    <div className="mr-3 p-1 rounded-full bg-blue-500/20 text-blue-400">
                      <Check className="w-4 h-4" />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>

              <Button 
                className="w-full py-7 text-lg bg-white text-blue-900 hover:bg-slate-200 rounded-xl font-bold shadow-lg"
                onClick={() => document.getElementById('payment-gate')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Secure Membership Now
              </Button>

              <p className="text-center mt-6 text-xs text-slate-500">
                Join 5,000+ active traders today.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;