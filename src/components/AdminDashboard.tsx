import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Users, 
  CheckCircle, 
  XCircle, 
  Search, 
  Eye, 
  LogOut, 
  TrendingUp,
  Clock,
  Filter
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

const AdminDashboard = ({ onExit }: { onExit: () => void }) => {
  const [submissions, setSubmissions] = useState([
    {
      id: '1',
      name: 'Sarah Connor',
      email: 'sarah@example.com',
      date: '2024-03-20',
      method: 'Bank',
      ref: 'TXN-99221',
      status: 'Pending',
    },
    {
      id: '2',
      name: 'Michael Scott',
      email: 'michael@dundermifflin.com',
      date: '2024-03-19',
      method: 'Crypto',
      ref: '0x88...a12',
      status: 'Verified',
    },
    {
      id: '3',
      name: 'Bruce Wayne',
      email: 'bruce@waynecorp.com',
      date: '2024-03-18',
      method: 'Bank',
      ref: 'GOTH-77',
      status: 'Rejected',
    }
  ]);

  const handleAction = (id: string, action: 'Verified' | 'Rejected') => {
    setSubmissions(prev => prev.map(s => s.id === id ? { ...s, status: action } : s));
    toast.success(`Submission ${action.toLowerCase()} successfully`);
  };

  return (
    <div className="flex min-h-screen bg-[#020617]">
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-800 bg-slate-950 p-6 hidden lg:flex flex-col">
        <div className="flex items-center gap-3 mb-10">
          <img 
            src="https://storage.googleapis.com/dala-prod-public-storage/attachments/d5d52fe0-68d2-4661-baf5-576f38778e38/1778285488283_file_00000000732861f492ac647361903f2d_1_-removebg-preview.png" 
            alt="Logo" 
            className="h-8 w-auto"
          />
          <span className="font-bold text-slate-200">Admin</span>
        </div>

        <nav className="space-y-2 flex-1">
          <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-blue-600 text-white font-medium">
            <LayoutDashboard className="w-5 h-5" />
            Submissions
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-slate-900 transition-colors">
            <Users className="w-5 h-5" />
            Traders
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-slate-900 transition-colors">
            <TrendingUp className="w-5 h-5" />
            Analytics
          </a>
        </nav>

        <Button variant="ghost" onClick={onExit} className="justify-start gap-3 text-slate-400 hover:text-red-400 hover:bg-red-400/10">
          <LogOut className="w-5 h-5" />
          Log Out
        </Button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Payment Submissions</h1>
            <p className="text-slate-400 text-sm">Manage and verify trader payments.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <Input placeholder="Search records..." className="pl-10 w-64 bg-slate-900 border-slate-800" />
            </div>
            <Button variant="outline" className="gap-2 border-slate-800 bg-slate-900 text-slate-300">
              <Filter className="w-4 h-4" />
              Filter
            </Button>
          </div>
        </header>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {[
            { label: 'Pending Verification', value: '12', icon: Clock, color: 'text-amber-400', bg: 'bg-amber-400/10' },
            { label: 'Total Verified', value: '1,248', icon: CheckCircle, color: 'text-green-400', bg: 'bg-green-400/10' },
            { label: 'Active Traders', value: '5,000+', icon: Users, color: 'text-blue-400', bg: 'bg-blue-400/10' },
          ].map((stat, i) => (
            <div key={i} className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
              <div className="flex justify-between items-start mb-4">
                <div className={`p-2 rounded-lg ${stat.bg} ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <Badge variant="outline" className="border-slate-800 text-slate-500">Live</Badge>
              </div>
              <p className="text-slate-500 text-sm mb-1">{stat.label}</p>
              <h3 className="text-2xl font-bold text-white">{stat.value}</h3>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950/50">
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Trader</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Date</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Method</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Reference</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Status</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {submissions.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-800/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-400">
                          {item.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-white font-medium">{item.name}</p>
                          <p className="text-slate-500 text-xs">{item.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-400 text-sm">{item.date}</td>
                    <td className="px-6 py-4">
                      <Badge variant="outline" className="bg-slate-950 border-slate-800">
                        {item.method}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-slate-400 text-xs font-mono">{item.ref}</td>
                    <td className="px-6 py-4">
                      <Badge 
                        className={
                          item.status === 'Verified' ? 'bg-green-500/10 text-green-500 border-green-500/20' :
                          item.status === 'Rejected' ? 'bg-red-500/10 text-red-500 border-red-500/20' :
                          'bg-amber-500/10 text-amber-500 border-amber-500/20'
                        }
                      >
                        {item.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-blue-500/10 hover:text-blue-400">
                          <Eye className="w-4 h-4" />
                        </Button>
                        {item.status === 'Pending' && (
                          <>
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className="h-8 w-8 p-0 hover:bg-green-500/10 hover:text-green-400"
                              onClick={() => handleAction(item.id, 'Verified')}
                            >
                              <CheckCircle className="w-4 h-4" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className="h-8 w-8 p-0 hover:bg-red-500/10 hover:text-red-400"
                              onClick={() => handleAction(item.id, 'Rejected')}
                            >
                              <XCircle className="w-4 h-4" />
                            </Button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;