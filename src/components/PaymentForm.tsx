import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, Send, ShieldCheck, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { toast } from 'sonner';

const PaymentForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    paymentMethod: 'Bank',
    transactionId: '',
  });
  const [fileName, setFileName] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.email || !formData.transactionId) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success('Payment Received – TIY LTD Forex Mastery', {
        description: 'Thank you for your payment confirmation. We are verifying your payment now.',
        duration: 5000,
      });
      // Reset form
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        paymentMethod: 'Bank',
        transactionId: '',
      });
      setFileName(null);
    }, 2000);
  };

  return (
    <motion.section 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="max-w-3xl mx-auto"
    >
      <div className="bg-[#0f172a] rounded-3xl border border-slate-800 p-8 lg:p-12 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/5 blur-[100px] -mr-32 -mt-32" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-red-600/5 blur-[100px] -ml-32 -mb-32" />
        
        <div className="relative z-10 text-center mb-10">
          <div className="inline-flex p-3 rounded-full bg-slate-950/50 border border-slate-800 mb-6">
            <Send className="w-8 h-8 text-blue-400" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-3">Verification Form</h2>
          <p className="text-slate-400">Submit your transaction details below for instant verification.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="fullName" className="text-slate-300">Full Name</Label>
              <Input 
                id="fullName" 
                placeholder="John Doe" 
                className="bg-slate-950 border-slate-800 focus:border-blue-500/50 h-12"
                value={formData.fullName}
                onChange={handleInputChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-slate-300">Email Address *</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="john@example.com" 
                className="bg-slate-950 border-slate-800 focus:border-blue-500/50 h-12"
                required
                value={formData.email}
                onChange={handleInputChange}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-slate-300">Phone Number</Label>
              <Input 
                id="phone" 
                placeholder="+1 234 567 890" 
                className="bg-slate-950 border-slate-800 focus:border-blue-500/50 h-12"
                value={formData.phone}
                onChange={handleInputChange}
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300 mb-3 block">Payment Method</Label>
              <RadioGroup 
                defaultValue="Bank" 
                className="flex gap-4"
                onValueChange={(val) => setFormData(prev => ({ ...prev, paymentMethod: val }))}
              >
                <div className="flex items-center space-x-2 bg-slate-950 px-4 py-2.5 rounded-lg border border-slate-800">
                  <RadioGroupItem value="Bank" id="bank" />
                  <Label htmlFor="bank" className="cursor-pointer">Bank</Label>
                </div>
                <div className="flex items-center space-x-2 bg-slate-950 px-4 py-2.5 rounded-lg border border-slate-800">
                  <RadioGroupItem value="Crypto" id="crypto" />
                  <Label htmlFor="crypto" className="cursor-pointer">Crypto</Label>
                </div>
              </RadioGroup>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="transactionId" className="text-slate-300">Transaction ID / Reference *</Label>
            <Input 
              id="transactionId" 
              placeholder="Enter your payment reference" 
              className="bg-slate-950 border-slate-800 focus:border-blue-500/50 h-12"
              required
              value={formData.transactionId}
              onChange={handleInputChange}
            />
          </div>

          <div className="space-y-2">
            <Label className="text-slate-300">Proof of Payment (Screenshot)</Label>
            <div className="relative">
              <input 
                type="file" 
                id="proof" 
                className="hidden" 
                onChange={handleFileChange}
                accept="image/*"
              />
              <label 
                htmlFor="proof" 
                className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-slate-800 rounded-2xl cursor-pointer hover:border-blue-500/50 bg-slate-950/50 transition-colors"
              >
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <Upload className="w-8 h-8 text-slate-500 mb-2" />
                  <p className="text-sm text-slate-400">
                    <span className="font-semibold">{fileName || 'Click to upload screenshot'}</span>
                  </p>
                </div>
              </label>
            </div>
          </div>

          <Button 
            disabled={isSubmitting}
            className="w-full py-7 text-lg bg-gradient-to-r from-blue-600 to-red-600 hover:from-blue-700 hover:to-red-700 text-white rounded-xl font-bold shadow-xl transition-all active:scale-[0.98]"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Processing...
              </>
            ) : (
              'Confirm Payment Done'
            )}
          </Button>

          <div className="flex justify-center items-center gap-2 text-slate-500 text-xs">
            <ShieldCheck className="w-4 h-4 text-green-500" />
            Your data is encrypted and secure with 256-bit SSL
          </div>
        </form>
      </div>
    </motion.section>
  );
};

export default PaymentForm;