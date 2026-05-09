import React, { useState } from "react";
import { motion } from "framer-motion";
import { Upload, CheckCircle2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/lib/supabase";

const CustomerForm: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    paymentMethod: "",
    transactionId: "",
  });
  const [file, setFile] = useState<File | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email) {
      toast.error("Email is required");
      return;
    }
    
    setLoading(true);
    
    try {
      let proofUrl = "";

      // 1. Upload proof if file exists
      if (file) {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const filePath = `proofs/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from('payment-proofs')
          .upload(filePath, file);

        if (uploadError) throw uploadError;
        
        const { data: urlData } = supabase.storage
          .from('payment-proofs')
          .getPublicUrl(filePath);
          
        proofUrl = urlData.publicUrl;
      }

      // 2. Insert into database
      const { error } = await supabase.from('payments').insert([{
        full_name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        payment_method: formData.paymentMethod,
        transaction_id: formData.transactionId,
        proof_url: proofUrl,
        status: 'pending'
      }]);

      if (error) throw error;
      
      toast.success("Payment confirmation sent successfully!");
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        paymentMethod: "",
        transactionId: "",
      });
      setFile(null);
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 p-8 opacity-5">
        <CheckCircle2 className="w-32 h-32 text-blue-500" />
      </div>
      
      <h3 className="text-2xl font-bold mb-2">Confirm Your Payment</h3>
      <p className="text-slate-400 mb-8 text-sm">Fill in the details below to verify your transaction.</p>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="fullName">Full Name</Label>
            <Input 
              id="fullName" 
              placeholder="John Doe" 
              className="bg-slate-800 border-slate-700 text-white"
              value={formData.fullName}
              onChange={e => setFormData({...formData, fullName: e.target.value})}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input 
              id="email" 
              type="email" 
              placeholder="john@example.com" 
              className="bg-slate-800 border-slate-700 text-white"
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
              required
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input 
              id="phone" 
              placeholder="+234 707 042 1421" 
              className="bg-slate-800 border-slate-700 text-white"
              value={formData.phone}
              onChange={e => setFormData({...formData, phone: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <Label>Payment Method</Label>
            <Select 
              value={formData.paymentMethod} 
              onValueChange={v => setFormData({...formData, paymentMethod: v})}
            >
              <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                <SelectValue placeholder="Select method" />
              </SelectTrigger>
              <SelectContent className="bg-slate-800 border-slate-700 text-white">
                <SelectItem value="bank">Bank Transfer</SelectItem>
                <SelectItem value="crypto">Crypto Wallet</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="transactionId">Transaction ID / Payment Reference</Label>
          <Input 
            id="transactionId" 
            placeholder="TRX-987654321" 
            className="bg-slate-800 border-slate-700 text-white"
            value={formData.transactionId}
            onChange={e => setFormData({...formData, transactionId: e.target.value})}
            required
          />
        </div>
        
        <div className="space-y-2">
          <Label>Upload Proof of Payment</Label>
          <div className="border-2 border-dashed border-slate-700 rounded-xl p-8 text-center hover:border-blue-500 transition-colors cursor-pointer group relative">
            <input 
              type="file" 
              className="absolute inset-0 opacity-0 cursor-pointer" 
              onChange={e => setFile(e.target.files ? e.target.files[0] : null)}
              accept="image/*"
            />
            {file ? (
              <div className="flex flex-col items-center gap-2">
                <div className="bg-green-500/20 p-2 rounded-full">
                  <CheckCircle2 className="w-6 h-6 text-green-500" />
                </div>
                <span className="text-sm font-medium text-white">{file.name}</span>
                <span className="text-xs text-slate-500">Click to change</span>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <Upload className="w-8 h-8 text-slate-500 group-hover:text-blue-500 transition-colors" />
                <span className="text-sm font-medium text-slate-400">Click or drag to upload screenshot</span>
                <span className="text-xs text-slate-600">PNG, JPG up to 5MB</span>
              </div>
            )}
          </div>
        </div>
        
        <Button 
          type="submit" 
          className="w-full py-6 text-lg font-bold bg-blue-600 hover:bg-blue-700 transition-all rounded-xl"
          disabled={loading}
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin mr-2" />
              Verifying...
            </>
          ) : (
            "Confirm Payment Done"
          )}
        </Button>
      </form>
    </div>
  );
};

export default CustomerForm;