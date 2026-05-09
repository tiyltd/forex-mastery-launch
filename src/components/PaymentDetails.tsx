import React from "react";
import { Copy, QrCode, CreditCard, Wallet, Phone, Mail } from "lucide-react";
import { toast } from "sonner";

const PaymentDetails: React.FC = () => {
  const bankDetails = {
    account: "9162220709",
    name: "TIY LTD GLOBAL",
    bank: "OPay"
  };
  
  const cryptoWallets = [
    { label: "TRC20 (USDT)", address: "TYNxux1CeiRaB4STENA3wBSGm3aMonE5kz" },
    { label: "BTC", address: "1MHrt9Joytex4xzBFWMpYqcBE949ZHLWVW" },
    { label: "ETH USDT", address: "0x469cbb7a588dbe40f053bec763cae5848886673a" },
    { label: "Tron (TRC20)", address: "TYNxux1CeiRaB4STENA3wBSGm3aMonE5kz" }
  ];

  const contactDetails = {
    phone: "+2347070421421",
    email: "tiyltdbusiness@gmail.com"
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copied to clipboard!`);
  };

  return (
    <div className="space-y-6">
      {/* Contact Support Section */}
      <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-3xl p-6">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <Phone className="w-5 h-5 text-green-500" />
          Support & Contact
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700/50 flex items-center justify-between">
            <div>
              <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Phone</div>
              <div className="font-mono text-sm font-bold text-slate-200">{contactDetails.phone}</div>
            </div>
            <button 
              onClick={() => copyToClipboard(contactDetails.phone, "Phone number")}
              className="p-2 hover:bg-slate-700 rounded-lg transition-colors text-slate-400 hover:text-white"
            >
              <Copy className="w-4 h-4" />
            </button>
          </div>
          <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700/50 flex items-center justify-between">
            <div>
              <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Email</div>
              <div className="font-mono text-sm font-bold text-slate-200">{contactDetails.email}</div>
            </div>
            <button 
              onClick={() => copyToClipboard(contactDetails.email, "Support email")}
              className="p-2 hover:bg-slate-700 rounded-lg transition-colors text-slate-400 hover:text-white"
            >
              <Copy className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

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
        <div className="space-y-4">
          {cryptoWallets.map((wallet, index) => (
            <div key={index} className="flex flex-col md:flex-row gap-6 p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
              <div className="flex-1 space-y-1">
                <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">{wallet.label} Address</div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-sm break-all font-medium text-slate-200">{wallet.address}</span>
                  <button 
                    onClick={() => copyToClipboard(wallet.address, `${wallet.label} address`)}
                    className="p-2 hover:bg-slate-700 rounded-lg transition-colors text-slate-400 hover:text-white shrink-0"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="w-20 h-20 bg-white p-1 rounded-lg flex items-center justify-center shrink-0 hidden md:flex">
                 <QrCode className="w-full h-full text-slate-950" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PaymentDetails;