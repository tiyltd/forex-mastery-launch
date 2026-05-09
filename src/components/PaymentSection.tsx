import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, CheckCircle2, Wallet, Landmark, QrCode } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const PaymentSection = () => {
  const [copiedType, setCopiedType] = useState<string | null>(null);

  const paymentDetails = {
    bank: {
      name: "TIY LTD GLOBAL",
      account: "1234567890",
      bankName: "PREMIUM INTERNATIONAL BANK",
      qr: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/8fd0434e-b087-4150-afe5-14796f653368/qr-bank-9736f762-1778285659559.webp"
    },
    crypto: {
      address: "0x1234567890abcdef1234567890abcdef12345678",
      network: "ERC20 / BEP20",
      qr: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/8fd0434e-b087-4150-afe5-14796f653368/qr-crypto-dee0bba6-1778285660092.webp"
    }
  };

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    toast.success(`${type} copied to clipboard!`);
    setTimeout(() => setCopiedType(null), 2000);
  };

  return (
    <section id="payment" className="space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-3xl lg:text-4xl font-bold text-white">Payment Methods</h2>
        <p className="text-slate-400">Choose your preferred way to pay $99 and join the elite.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Bank Transfer */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="p-8 rounded-2xl bg-slate-900/40 border border-slate-800 hover:border-blue-500/50 transition-all duration-300 group"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400">
              <Landmark className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Bank Transfer</h3>
              <p className="text-sm text-slate-500">Fast local & international</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex justify-center mb-6">
              <div className="relative p-2 bg-white rounded-xl group-hover:scale-105 transition-transform">
                <img src={paymentDetails.bank.qr} alt="Bank QR" className="w-40 h-40 object-cover rounded-lg" />
                <div className="absolute inset-0 flex items-center justify-center bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity">
                   <QrCode className="w-8 h-8 text-blue-600" />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-slate-950/50 border border-slate-800">
                <label className="text-[10px] uppercase tracking-wider text-slate-500 font-bold mb-1 block">Bank Name</label>
                <p className="text-white font-medium">{paymentDetails.bank.bankName}</p>
              </div>
              
              <div className="p-4 rounded-xl bg-slate-950/50 border border-slate-800 relative group/item">
                <label className="text-[10px] uppercase tracking-wider text-slate-500 font-bold mb-1 block">Account Number</label>
                <div className="flex justify-between items-center">
                  <p className="text-white font-mono text-lg">{paymentDetails.bank.account}</p>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="h-8 w-8 p-0 hover:bg-blue-500/10 hover:text-blue-400"
                    onClick={() => copyToClipboard(paymentDetails.bank.account, 'Bank Account')}
                  >
                    {copiedType === 'Bank Account' ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Crypto Payment */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="p-8 rounded-2xl bg-slate-900/40 border border-slate-800 hover:border-red-500/50 transition-all duration-300 group"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 rounded-xl bg-red-500/10 text-red-400">
              <Wallet className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Crypto Wallet</h3>
              <p className="text-sm text-slate-500">Global & Instantaneous</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex justify-center mb-6">
              <div className="relative p-2 bg-white rounded-xl group-hover:scale-105 transition-transform">
                <img src={paymentDetails.crypto.qr} alt="Crypto QR" className="w-40 h-40 object-cover rounded-lg" />
                <div className="absolute inset-0 flex items-center justify-center bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity">
                   <QrCode className="w-8 h-8 text-red-600" />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-slate-950/50 border border-slate-800">
                <label className="text-[10px] uppercase tracking-wider text-slate-500 font-bold mb-1 block">Network</label>
                <p className="text-white font-medium">{paymentDetails.crypto.network}</p>
              </div>
              
              <div className="p-4 rounded-xl bg-slate-950/50 border border-slate-800 relative group/item">
                <label className="text-[10px] uppercase tracking-wider text-slate-500 font-bold mb-1 block">Wallet Address</label>
                <div className="flex justify-between items-center gap-2">
                  <p className="text-white font-mono text-sm break-all leading-tight">{paymentDetails.crypto.address}</p>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="h-8 w-8 p-0 flex-shrink-0 hover:bg-red-500/10 hover:text-red-400"
                    onClick={() => copyToClipboard(paymentDetails.crypto.address, 'Wallet Address')}
                  >
                    {copiedType === 'Wallet Address' ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PaymentSection;