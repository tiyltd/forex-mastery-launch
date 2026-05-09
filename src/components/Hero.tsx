import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Zap, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/8fd0434e-b087-4150-afe5-14796f653368/forex-bg-448c0256-1778285663271.webp" 
          alt="Background" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#020617] via-transparent to-[#020617]" />
        <div className="absolute inset-0 bg-radial-gradient from-blue-500/10 via-transparent to-transparent opacity-50" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center px-4 py-1.5 mb-8 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm font-medium">
            <ShieldCheck className="w-4 h-4 mr-2" />
            Payment Verified & Secure
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-white via-blue-200 to-red-400 bg-clip-text text-transparent">
            Join TIY LTD Forex Mastery <br />
            <span className="text-white">Private Channel</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-xl text-slate-400 mb-10 leading-relaxed">
            Get exclusive signals, mentorship, and market insights after payment verification. 
            Master Forex. Trade With Confidence.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              size="lg" 
              className="w-full sm:w-auto px-8 py-6 text-lg bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all duration-300"
              onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Get Access Now
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <div className="flex items-center gap-2 text-slate-500 text-sm">
              <Zap className="w-4 h-4 text-red-500" />
              Instant verification process
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-16 relative rounded-2xl border border-slate-800 bg-slate-900/50 backdrop-blur overflow-hidden group shadow-2xl"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-red-500/10 opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
          <div className="p-8 lg:p-12 flex flex-col lg:flex-row items-center gap-8">
            <div className="flex-1 text-left space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-500/20 text-blue-400">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-white">Live Market Analysis</h3>
              </div>
              <p className="text-slate-400">
                Receive real-time updates and professional grade analysis on major currency pairs, indices, and commodities.
              </p>
            </div>
            <div className="h-px lg:h-20 w-full lg:w-px bg-slate-800" />
            <div className="flex-1 text-left space-y-4">
              <div className="flex items-center gap-3 text-red-400">
                <div className="p-2 rounded-lg bg-red-500/20">
                  <Zap className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-white">High Accuracy Signals</h3>
              </div>
              <p className="text-slate-400">
                Join our elite community and trade using our battle-tested strategies with precise entry and exit points.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;