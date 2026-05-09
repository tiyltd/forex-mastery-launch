import React from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#020617]/80 backdrop-blur-md border-b border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center items-center h-20">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center"
          >
            <img 
              src="https://storage.googleapis.com/dala-prod-public-storage/attachments/d5d52fe0-68d2-4661-baf5-576f38778e38/1778285488283_file_00000000732861f492ac647361903f2d_1_-removebg-preview.png" 
              alt="TIY LTD Logo" 
              className="h-16 w-auto object-contain"
            />
          </motion.div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;