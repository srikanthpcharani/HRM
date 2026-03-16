'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Table from '@/components/ui/Table';
import Modal from '@/components/ui/Modal';
import { 
  FilePlus, 
  CheckCircle2, 
  XCircle, 
  Clock,
  Calendar,
  AlertCircle
} from 'lucide-react';
import { motion } from 'framer-motion';
import api from '@/lib/axios';

interface LeaveRequest {
  id: string;
  type?: string;
  fromdate?: string;
  todate?: string;
  reason?: string;
  status: 'approved' | 'rejected' | 'pending';
  applicant?: string;
  uid?: string;
}

export default function LeavesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(false);
  const [myLeaves, setMyLeaves] = useState<LeaveRequest[]>([]);
  const [pendingRequests, setPendingRequests] = useState<LeaveRequest[]>([]);
  const [formData, setFormData] = useState({
    fromdate: '',
    todate: '',
    reason: '',
    type: 'Sick Leave'
  });

  const fetchMyLeaves = useCallback(() => {
    api.get('/leaves')
      .then((response) => {
        if (response.data.success) {
          setMyLeaves(response.data.data);
        }
      })
      .catch((error) => {
        console.error('Fetch my leaves error:', error);
      });
  }, []);

  const fetchPendingRequests = useCallback(() => {
    api.get('/leaves/pending')
      .then((response) => {
        if (response.data.success) {
          setPendingRequests(response.data.data);
        }
      })
      .catch((error) => {
        console.error('Fetch pending requests error:', error);
      });
  }, []);

  useEffect(() => {
    fetchMyLeaves();
    if (isAdmin) {
      fetchPendingRequests();
    }
  }, [fetchMyLeaves, fetchPendingRequests, isAdmin]);

  const handleApplyLeave = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    api.post('/applyleave', {
      fromdate: formData.fromdate,
      todate: formData.todate,
      reason: `${formData.type}: ${formData.reason}`
    })
    .then((res) => {
      setIsModalOpen(false);
      setFormData({ fromdate: '', todate: '', reason: '', type: 'Sick Leave' });
      fetchMyLeaves();
    })
    .catch((error) => {
      console.error('Apply leave error:', error);
    })
    .finally(() => {
      setLoading(false);
    });
  };

  const handleApproveLeave = (leaveId: string) => {
    setLoading(true);
    api.post(`/approveleave/${leaveId}`)
    .then(() => {
      fetchPendingRequests();
      fetchMyLeaves();
    })
    .catch((error) => {
      console.error('Approve leave error:', error);
    })
    .finally(() => {
      setLoading(false);
    });
  };

  const myColumns: any[] = [
    { 
      header: 'Type', 
      accessor: (l: LeaveRequest) => {
        const parts = l.reason?.split(':');
        return parts && parts.length > 1 ? parts[0] : 'Leave';
      }
    },
    { header: 'Duration', accessor: (l: LeaveRequest) => `${l.fromdate} to ${l.todate}` },
    {
      header: 'Status',
      accessor: (l: LeaveRequest) => (
        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
          l.status === 'approved' ? 'bg-green-100 text-green-700' :
          l.status === 'pending' ? 'bg-orange-100 text-orange-700' :
          'bg-red-100 text-red-700'
        }`}>
          {l.status}
        </span>
      ),
    },
  ];

  const adminColumns: any[] = [
    { header: 'Applicant', accessor: 'applicant' },
    { 
      header: 'Type', 
      accessor: (l: LeaveRequest) => {
        const parts = l.reason?.split(':');
        return parts && parts.length > 1 ? parts[0] : 'Leave';
      }
    },
    { header: 'Duration', accessor: (l: LeaveRequest) => `${l.fromdate} to ${l.todate}` },
    {
      header: 'Actions',
      accessor: (l: any) => (
        <div className="flex items-center gap-2">
          <button 
            onClick={() => handleApproveLeave(l.id)}
            disabled={loading}
            className="px-3 py-1 bg-green-600 text-white text-xs font-bold rounded-lg hover:bg-green-700 transition-colors flex items-center gap-1 disabled:opacity-50"
          >
            <CheckCircle2 className="h-3.5 w-3.5" /> Approve
          </button>
          <button className="px-3 py-1 bg-red-600 text-white text-xs font-bold rounded-lg hover:bg-red-700 transition-colors flex items-center gap-1">
            <XCircle className="h-3.5 w-3.5" /> Reject
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Leave Management</h1>
          <p className="text-slate-500">Apply for leaves and track your requests.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsAdmin(!isAdmin)}
            className="px-4 py-2 bg-slate-100 text-slate-600 rounded-xl text-xs font-bold hover:bg-slate-200 transition-colors border border-slate-200"
          >
            Switch to {isAdmin ? 'Employee' : 'Admin'} View
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl flex items-center gap-2 font-semibold shadow-lg shadow-blue-500/20 transition-all"
          >
            <FilePlus className="h-5 w-5" />
            Apply Leave
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><Clock className="h-4 w-4" /></div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Available Balance</span>
          </div>
          <p className="text-3xl font-black text-slate-900">14 Days</p>
        </div>
        <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-green-50 text-green-600 rounded-lg"><CheckCircle2 className="h-4 w-4" /></div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Approved This Year</span>
          </div>
          <p className="text-3xl font-black text-slate-900">
            {myLeaves.filter(l => l.status === 'approved').length} Days
          </p>
        </div>
        <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-orange-50 text-orange-600 rounded-lg"><AlertCircle className="h-4 w-4" /></div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Pending Requests</span>
          </div>
          <p className="text-3xl font-black text-slate-900">
            {myLeaves.filter(l => l.status === 'pending').length} Requests
          </p>
        </div>
      </div>

      {isAdmin && (
        <div className="bg-white rounded-2xl border-2 border-orange-100 shadow-xl overflow-hidden">
          <div className="p-6 border-b border-orange-50 flex items-center justify-between bg-orange-50/30">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-100 text-orange-600 rounded-lg"><Clock className="h-5 w-5" /></div>
              <h2 className="text-lg font-bold text-slate-900">Pending Leave Requests (Admin)</h2>
            </div>
          </div>
          <Table columns={adminColumns} data={pendingRequests} />
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-900">My Leave History</h2>
        </div>
        <Table columns={myColumns} data={myLeaves} />
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Apply for Leave"
      >
        <form onSubmit={handleApplyLeave} className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">Leave Type</label>
            <select 
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-blue-500/20 outline-none"
            >
              <option>Sick Leave</option>
              <option>Casual Leave</option>
              <option>Vacation</option>
              <option>Paternity Leave</option>
            </select>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase">Start Date</label>
              <input 
                type="date" 
                value={formData.fromdate}
                required
                onChange={(e) => setFormData({ ...formData, fromdate: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm outline-none" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase">End Date</label>
              <input 
                type="date" 
                value={formData.todate}
                required
                onChange={(e) => setFormData({ ...formData, todate: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm outline-none" 
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">Reason</label>
            <textarea 
              rows={3}
              value={formData.reason}
              required
              onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
              placeholder="Brief explanation for leave..."
              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm outline-none resize-none"
            />
          </div>

          <div className="pt-4 flex gap-3">
            <button 
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="flex-1 px-4 py-2.5 bg-slate-100 text-slate-600 font-semibold rounded-xl hover:bg-slate-200 transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit"
              disabled={loading}
              className="flex-1 px-4 py-2.5 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20 disabled:opacity-50"
            >
              {loading ? 'Submitting...' : 'Submit Application'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
