'use client';

import React, { useState } from 'react';
import Table from '@/components/ui/Table';
import Modal from '@/components/ui/Modal';
import { 
  CreditCard, 
  Download, 
  Search, 
  Plus,
  DollarSign,
  Briefcase,
  Calendar,
  CheckCircle,
  Eye,
  AlertCircle
} from 'lucide-react';
import { motion } from 'framer-motion';
import api from '@/lib/axios';

interface PayrollRecord {
  id: string;
  name: string;
  month: string;
  baseSalary: string;
  deductions: string;
  netPay: string;
  status: 'Paid' | 'Processing' | 'On Hold';
}

export default function PayrollPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [formData, setFormData] = useState({
    uid: '',
    salary: 0,
    bonus: 0,
    deduction: 0
  });

  const handleGeneratePayroll = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    api.post('/payroll', {
      uid: formData.uid,
      salary: Number(formData.salary),
      bonus: Number(formData.bonus),
      deduction: Number(formData.deduction)
    })
    .then(() => {
      setIsModalOpen(false);
    })
    .catch((error) => {
      console.error('Payroll generation error:', error);
    })
    .finally(() => {
      setLoading(false);
    });
  };

  const payrollData: PayrollRecord[] = [
    { id: '1', name: 'John Doe', month: 'Feb 2024', baseSalary: '$5,000', deductions: '$450', netPay: '$4,550', status: 'Paid' },
    { id: '2', name: 'Jane Smith', month: 'Feb 2024', baseSalary: '$6,200', deductions: '$580', netPay: '$5,620', status: 'Paid' },
    { id: '3', name: 'Mike Johnson', month: 'Feb 2024', baseSalary: '$4,800', deductions: '$400', netPay: '$4,400', status: 'Processing' },
    { id: '4', name: 'Sarah Wilson', month: 'Feb 2024', baseSalary: '$5,500', deductions: '$500', netPay: '$5,000', status: 'On Hold' },
  ];

  const columns: any[] = [
    {
      header: 'Employee',
      accessor: (p: PayrollRecord) => (
        <div>
          <p className="font-semibold text-slate-900">{p.name}</p>
          <p className="text-[10px] text-slate-400 font-bold uppercase">{p.id}</p>
        </div>
      ),
    },
    { header: 'Month', accessor: 'month' },
    { header: 'Base Salary', accessor: 'baseSalary' },
    { header: 'Deductions', accessor: 'deductions' },
    { 
      header: 'Net Pay', 
      accessor: (p: PayrollRecord) => <span className="font-bold text-slate-900">{p.netPay}</span> 
    },
    {
      header: 'Status',
      accessor: (p: PayrollRecord) => (
        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
          p.status === 'Paid' ? 'bg-green-100 text-green-700' :
          p.status === 'Processing' ? 'bg-blue-100 text-blue-700' :
          'bg-orange-100 text-orange-700'
        }`}>
          {p.status}
        </span>
      ),
    },
    {
      header: 'Actions',
      accessor: (p: PayrollRecord) => (
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-slate-100 text-slate-500 rounded-lg transition-colors">
            <Eye className="h-4 w-4" />
          </button>
          <button className="p-2 hover:bg-slate-100 text-slate-500 rounded-lg transition-colors">
            <Download className="h-4 w-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Payroll Management</h1>
          <p className="text-slate-500">Manage salary processing, history and disbursements.</p>
        </div>
        
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-slate-950 hover:bg-slate-900 text-white px-4 py-2.5 rounded-xl flex items-center gap-2 font-semibold shadow-lg transition-all"
        >
          <Plus className="h-5 w-5 text-blue-400" />
          Generate New Payroll
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Payout</p>
          <h3 className="text-2xl font-black text-slate-900">$184,500</h3>
          <p className="text-xs text-green-600 font-bold mt-2">↑ 12% vs last month</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Paid Invoices</p>
          <h3 className="text-2xl font-black text-slate-900">142</h3>
          <p className="text-xs text-blue-600 font-bold mt-2">Processing 08</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Deductions</p>
          <h3 className="text-2xl font-black text-slate-900">$12,400</h3>
          <p className="text-xs text-slate-400 font-bold mt-2">Tax, Insurance, etc.</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Upcoming Payout</p>
          <h3 className="text-2xl font-black text-slate-900">March 28</h3>
          <p className="text-xs text-orange-600 font-bold mt-2">Next payment cycle</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h2 className="text-lg font-bold text-slate-900">Payroll History</h2>
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search employee..."
              className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 pl-10 pr-4 text-xs outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
            />
          </div>
        </div>
        <Table columns={columns} data={payrollData} />
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Generate Monthly Payroll"
      >
        <form onSubmit={handleGeneratePayroll} className="space-y-4">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Employee UID</label>
            <input 
              type="text" 
              value={formData.uid}
              onChange={(e) => setFormData({ ...formData, uid: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm outline-none" 
              placeholder="e.g. user_uid_123"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Base Salary</label>
              <input 
                type="number" 
                value={formData.salary}
                onChange={(e) => setFormData({ ...formData, salary: Number(e.target.value) })}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm outline-none" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Bonus</label>
              <input 
                type="number" 
                value={formData.bonus}
                onChange={(e) => setFormData({ ...formData, bonus: Number(e.target.value) })}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm outline-none" 
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Deductions (Negative)</label>
            <input 
              type="number" 
              value={formData.deduction}
              onChange={(e) => setFormData({ ...formData, deduction: Number(e.target.value) })}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm outline-none" 
              placeholder="-500"
            />
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600 font-medium">Estimated Net Payout</span>
              <span className="text-lg font-black text-green-600">
                ${(formData.salary + formData.bonus + formData.deduction).toLocaleString()}
              </span>
            </div>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-slate-950 text-white font-bold rounded-xl hover:bg-slate-900 transition-all shadow-xl flex items-center justify-center gap-3 disabled:opacity-50"
          >
            <CheckCircle className="h-5 w-5 text-blue-400" />
            {loading ? 'Processing...' : 'Generate Payroll'}
          </button>
        </form>
      </Modal>
    </div>
  );
}
