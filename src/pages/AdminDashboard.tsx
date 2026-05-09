import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Users, 
  CheckCircle, 
  XCircle, 
  Eye, 
  Search, 
  Filter, 
  LogOut, 
  TrendingUp,
  Clock,
  ExternalLink
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { supabase } from "@/lib/supabase";

interface AdminDashboardProps {
  onLogout: () => void;
}

interface PaymentSubmission {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  payment_method: string;
  transaction_id: string;
  created_at: string;
  status: "pending" | "verified" | "rejected";
  proof_url: string;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout }) => {
  const [submissions, setSubmissions] = useState<PaymentSubmission[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSubmissions();
    
    // Subscribe to changes
    const channel = supabase
      .channel('schema-db-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'payments' }, () => {
        fetchSubmissions();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const fetchSubmissions = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('payments')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      toast.error("Failed to fetch submissions");
    } else {
      setSubmissions(data || []);
    }
    setLoading(false);
  };

  const updateStatus = async (id: string, status: "verified" | "rejected") => {
    const { error } = await supabase
      .from('payments')
      .update({ status })
      .eq('id', id);

    if (error) {
      toast.error("Update failed");
    } else {
      if (status === "verified") {
        toast.success("Payment verified! Welcome email sent to customer.");
      } else {
        toast.error("Payment rejected.");
      }
      fetchSubmissions();
    }
  };

  const filteredSubmissions = submissions.filter(s => 
    s.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.transaction_id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-950 flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-800 flex flex-col p-6 hidden lg:flex">
        <div className="flex items-center gap-2 mb-10">
          <img 
            src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/8fd0434e-b087-4150-afe5-14796f653368/brand-logo-ca739c28-1778285428288.webp" 
            alt="Logo" 
            className="h-8 w-auto"
          />
          <span className="font-bold text-sm text-slate-200">ADMIN PANEL</span>
        </div>
        
        <nav className="flex-1 space-y-2">
          <div className="p-3 bg-blue-600/10 text-blue-400 rounded-lg flex items-center gap-3 font-medium">
            <Users className="w-4 h-4" /> Submissions
          </div>
        </nav>
        
        <button 
          onClick={onLogout}
          className="mt-auto p-3 text-slate-400 hover:text-red-400 rounded-lg flex items-center gap-3 transition-colors"
        >
          <LogOut className="w-4 h-4" /> Logout
        </button>
      </aside>
      
      {/* Main Content */}
      <main className="flex-1 overflow-auto p-4 md:p-8">
        <header className="flex flex-col md:row items-start md:items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-bold">Payment Submissions</h1>
            <p className="text-slate-500">Manage access requests and verify transactions</p>
          </div>
          
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <Input 
                placeholder="Search clients..." 
                className="bg-slate-900 border-slate-800 pl-10 text-slate-200"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </header>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <div className="text-slate-500 text-sm mb-1 flex items-center gap-2">
              <Clock className="w-4 h-4 text-orange-500" /> Pending Review
            </div>
            <div className="text-3xl font-bold text-white">{submissions.filter(s => s.status === "pending").length}</div>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <div className="text-slate-500 text-sm mb-1 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-500" /> Total Verified
            </div>
            <div className="text-3xl font-bold text-white">{submissions.filter(s => s.status === "verified").length}</div>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <div className="text-slate-500 text-sm mb-1 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-500" /> Total Revenue
            </div>
            <div className="text-3xl font-bold text-white">${submissions.filter(s => s.status === "verified").length * 99}</div>
          </div>
        </div>
        
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
          <Table>
            <TableHeader className="bg-slate-800/50">
              <TableRow className="hover:bg-transparent border-slate-800">
                <TableHead className="text-slate-400">Customer</TableHead>
                <TableHead className="text-slate-400">Method</TableHead>
                <TableHead className="text-slate-400">Transaction ID</TableHead>
                <TableHead className="text-slate-400">Date</TableHead>
                <TableHead className="text-slate-400">Status</TableHead>
                <TableHead className="text-right text-slate-400">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <AnimatePresence mode="popLayout">
                {filteredSubmissions.map((sub) => (
                  <motion.tr 
                    key={sub.id}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="border-slate-800 hover:bg-slate-800/30 transition-colors text-slate-300"
                  >
                    <TableCell>
                      <div className="font-medium text-slate-100">{sub.full_name}</div>
                      <div className="text-xs text-slate-500">{sub.email}</div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="font-normal border-slate-700">
                        {sub.payment_method}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-mono text-xs">{sub.transaction_id}</TableCell>
                    <TableCell className="text-slate-400 text-xs">
                      {new Date(sub.created_at).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <Badge 
                        className={
                          sub.status === "verified" ? "bg-green-500/10 text-green-500 hover:bg-green-500/20" :
                          sub.status === "rejected" ? "bg-red-500/10 text-red-500 hover:bg-red-500/20" :
                          "bg-orange-500/10 text-orange-500 hover:bg-orange-500/20"
                        }
                      >
                        {sub.status.charAt(0).toUpperCase() + sub.status.slice(1)}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        {sub.proof_url && (
                          <a 
                            href={sub.proof_url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="p-2 hover:bg-slate-700 rounded-lg text-slate-400"
                          >
                            <Eye className="w-4 h-4" />
                          </a>
                        )}
                        {sub.status === "pending" && (
                          <>
                            <Button 
                              size="sm" 
                              className="h-8 bg-green-600 hover:bg-green-700"
                              onClick={() => updateStatus(sub.id, "verified")}
                            >
                              Verify
                            </Button>
                            <Button 
                              size="sm" 
                              variant="ghost" 
                              className="h-8 text-red-400 hover:text-red-300 hover:bg-red-900/20"
                              onClick={() => updateStatus(sub.id, "rejected")}
                            >
                              Reject
                            </Button>
                          </>
                        )}
                      </div>
                    </TableCell>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </TableBody>
          </Table>
          
          {!loading && filteredSubmissions.length === 0 && (
            <div className="p-20 text-center">
              <div className="text-slate-500 mb-2">No submissions found</div>
              <p className="text-sm text-slate-600">Try adjusting your search filters</p>
            </div>
          )}
        </div >
      </main >
    </div >
  );
};

export default AdminDashboard;