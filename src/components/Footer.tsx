import React from 'react';
import { ShieldCheck, Facebook, Twitter, Instagram, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#01040a] border-t border-slate-900 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <img 
              src="https://storage.googleapis.com/dala-prod-public-storage/attachments/d5d52fe0-68d2-4661-baf5-576f38778e38/1778285488283_file_00000000732861f492ac647361903f2d_1_-removebg-preview.png" 
              alt="Logo" 
              className="h-12 w-auto"
            />
            <p className="text-slate-500 max-w-sm leading-relaxed">
              TIY LTD Forex Mastery is a leading educational platform dedicated to helping traders achieve financial independence through expert market analysis and high-accuracy signals.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Mail].map((Icon, i) => (
                <a key={i} href="#" className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-blue-500/50 transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-slate-500">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Home</a></li>
              <li><a href="#pricing" className="hover:text-blue-400 transition-colors">Pricing</a></li>
              <li><a href="#payment" className="hover:text-blue-400 transition-colors">Payment Methods</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Contact</h4>
            <ul className="space-y-4 text-slate-500">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                support@tiyltd.com
              </li>
              <li className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 mt-1" />
                Authorized Forex Academy <br />
                Global HQ, London, UK
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-600">
          <p>© {new Date().getFullYear()} TIY LTD Forex Mastery. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/5 border border-green-500/20 text-green-500 font-medium">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Systems Online
            </div>
            <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-slate-900 border border-slate-800">
               <ShieldCheck className="w-3 h-3 text-blue-500" />
               SSL Secure
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;