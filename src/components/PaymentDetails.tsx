import React, { useEffect, useState } from "react";
import { Copy, QrCode, CreditCard, Wallet } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";

const PaymentDetails: React.FC = () => {
  const [bankDetails, setBankDetails] = useState({
    account: "Loading...",
    name: "Loading...",
    bank: "Loading..."
  });
  
  const [cryptoDetails, setCryptoDetails] = useState({
    address: "Loading...",
    network: "USDT (ERC20)"
  });

  useEffect(() => {
    const fetchSettings = async () => {
      const { data } = await supabase.from('settings').select('*');
      if (data) {
        const bank = data.find(s => s.key === 'bank_details')?.value;
        const crypto = data.find(s => s.key === 'crypto_details')?.value;
        if (bank) setBankDetails(bank);
        if (crypto) setCryptoDetails(crypto);
      }
    };
    fetchSettings();
  }, []);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copied to clipboard!`);
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-3xl p-8">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-blue-500" />
          Bank Transfer
        </h3>
        <div className="space-y-4">
          <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700/50 group">
            <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Account Number</div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-lg font-bold text-slate-200">{bankDetails.account}</span>
              <button 
                onClick={() => copyToClipboard(bankDetails.account, "Account number")}
                className="p-2 hover:bg-slate-700 rounded-lg transition-colors text-slate-400 hover:text-white"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-slate-800/30 rounded-lg">
              <div className="text-xs text-slate-500 mb-1">Bank</div>
              <div className="font-medium text-sm text-slate-300">{bankDetails.bank}</div>
            </div>
            <div className="p-3 bg-slate-800/30 rounded-lg">
              <div className="text-xs text-slate-500 mb-1">Account Name</div>
              <div className="font-medium text-sm text-slate-300">{bankDetails.name}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-3xl p-8">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Wallet className="w-5 h-5 text-red-500" />
          Crypto Payment
        </h3>
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-1 space-y-4">
            <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700/50 group">
              <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Wallet Address ({cryptoDetails.network})</div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm break-all font-medium pr-4 text-slate-200">{cryptoDetails.address}</span>
                <button 
                  onClick={() => copyToClipboard(cryptoDetails.address, "Wallet address")}
                  className="p-2 hover:bg-slate-700 rounded-lg transition-colors text-slate-400 hover:text-white"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
          <div className="w-32 h-32 bg-white p-2 rounded-xl flex items-center justify-center shrink-0">
             <QrCode className="w-full h-full text-slate-950" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentDetails;