'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Table from '@/components/ui/Table';
import { 
  Clock, 
  MapPin, 
  ArrowRightCircle, 
  ArrowLeftCircle,
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  TrendingUp
} from 'lucide-react';
import { motion } from 'framer-motion';
import api from '@/lib/axios';

interface AttendanceRecord {
  id: string;
  date: string;
  checkin: string;
  checkout: string | null;
  totalHours: number | null;
  status: string;
  location: string;
}

export default function AttendancePage() {
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [loading, setLoading] = useState(false);
  const [statusLoading, setStatusLoading] = useState(true);
  const [history, setHistory] = useState<AttendanceRecord[]>([]);
  const [view, setView] = useState<'daily' | 'monthly'>('daily');
  const [currentTime, setCurrentTime] = useState(new Date());

  const fetchAttendanceStatus = useCallback(() => {
    setStatusLoading(true);
    api.get('/attendance/status')
      .then((response) => {
        if (response.data.success) {
          setIsCheckedIn(response.data.isCheckedIn);
        }
      })
      .catch((error) => {
        console.error('Fetch attendance status error:', error);
      })
      .finally(() => {
        setStatusLoading(false);
      });
  }, []);

  const fetchAttendanceHistory = useCallback(() => {
    api.get('/attendance/history')
      .then((response) => {
        if (response.data.success) {
          setHistory(response.data.data);
        }
      })
      .catch((error) => {
        console.error('Fetch attendance history error:', error);
      });
  }, []);

  useEffect(() => {
    fetchAttendanceStatus();
    fetchAttendanceHistory();
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, [fetchAttendanceStatus, fetchAttendanceHistory]);

  const handleAttendance = () => {
    setLoading(true);
    if (!isCheckedIn) {
      api.post('/checkin', { location: 'Office', notes: 'Manual check-in' })
        .then((res) => {
          if (res.data.success) {
            setIsCheckedIn(true);
          }
          fetchAttendanceHistory();
        })
        .catch((error) => {
          console.error('Attendance error:', error);
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      api.put('/checkout')
        .then((res) => {
          if (res.data.success) {
            setIsCheckedIn(false);
          }
          fetchAttendanceHistory();
        })
        .catch((error) => {
          console.error('Attendance error:', error);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  };

  const formatTime = (isoString: string | null) => {
    if (!isoString) return '--:--';
    return new Date(isoString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const columns: any[] = [
    { header: 'Date', accessor: 'date' },
    { 
      header: 'Check In', 
      accessor: (rec: AttendanceRecord) => formatTime(rec.checkin)
    },
    { 
      header: 'Check Out', 
      accessor: (rec: AttendanceRecord) => formatTime(rec.checkout)
    },
    { 
      header: 'Total Hours', 
      accessor: (rec: AttendanceRecord) => rec.totalHours ? `${rec.totalHours}h` : '--'
    },
    {
      header: 'Status',
      accessor: (rec: AttendanceRecord) => (
        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
          rec.status === 'present' ? 'bg-green-100 text-green-700' :
          rec.status === 'late' ? 'bg-orange-100 text-orange-700' :
          'bg-red-100 text-red-700'
        }`}>
          {rec.status}
        </span>
      ),
    },
  ];

  const averageHours = history.length > 0 
    ? (history.reduce((acc, curr) => acc + (curr.totalHours || 0), 0) / history.length).toFixed(1)
    : '0';

  const lateArrivals = history.filter(r => r.status === 'late').length;

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Attendance</h1>
          <p className="text-slate-500">Track your daily working hours and attendance status.</p>
        </div>
        
        <div className="flex bg-white p-1 rounded-xl border border-slate-200 shadow-sm">
          <button 
            onClick={() => setView('daily')}
            className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all ${view === 'daily' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            Daily
          </button>
          <button 
            onClick={() => setView('monthly')}
            className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all ${view === 'monthly' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            Monthly
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Check-in Card */}
        <div className="lg:col-span-1 bg-white rounded-2xl border border-slate-200 shadow-sm p-8 flex flex-col items-center justify-center text-center">
          <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-6">
            <Clock className="h-10 w-10 text-blue-600 animate-pulse" />
          </div>
          <h2 className="text-4xl font-black text-slate-900 mb-2">
            {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </h2>
          <p className="text-slate-500 mb-8">{currentTime.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
          
          <div className="w-full space-y-4">
            <button 
              onClick={handleAttendance}
              disabled={loading || statusLoading}
              className={`w-full py-4 rounded-xl flex items-center justify-center gap-3 font-bold transition-all shadow-lg ${
                !isCheckedIn 
                  ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-500/20' 
                  : 'bg-red-600 hover:bg-red-700 text-white shadow-red-500/20'
              } ${loading || statusLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {statusLoading ? 'Loading...' : !isCheckedIn ? (
                <>
                  <ArrowRightCircle className="h-6 w-6" />
                  Clock In
                </>
              ) : (
                <>
                  <ArrowLeftCircle className="h-6 w-6" />
                  Clock Out
                </>
              )}
            </button>
            <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
              <MapPin className="h-3 w-3" />
              <span>Office - Manual Entry</span>
            </div>
          </div>
        </div>

        {/* Info Cards */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl text-white shadow-xl shadow-blue-500/20">
            <h3 className="text-sm font-bold opacity-80 mb-2 uppercase tracking-widest">Average Working Hours</h3>
            <p className="text-3xl font-black">{averageHours}h</p>
            <div className="mt-4 flex items-center gap-2 text-xs bg-white/20 w-fit px-2 py-1 rounded-lg">
              <TrendingUp className="h-3 w-3" />
              <span>Based on this month</span>
            </div>
          </div>
          <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
            <h3 className="text-sm font-bold text-slate-500 mb-2 uppercase tracking-widest">Late Arrivals</h3>
            <p className="text-3xl font-black text-slate-900">{lateArrivals.toString().padStart(2, '0')}</p>
            <p className="text-xs text-slate-400 mt-4 italic">Punctuality is key!</p>
          </div>
          <div className="md:col-span-2 p-6 bg-slate-950 rounded-2xl text-white shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold opacity-80 uppercase tracking-widest">Weekly Attendance</h3>
              <span className="text-xs font-bold text-blue-400">Activity Overview</span>
            </div>
            <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 w-[60%] rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
            </div>
            <div className="mt-4 grid grid-cols-7 gap-2">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
                <div key={i} className="text-center">
                  <div className={`h-1.5 w-full rounded-full mb-2 ${i >= 1 && i <= 5 ? 'bg-blue-500' : 'bg-slate-800'}`}></div>
                  <span className="text-[10px] font-bold text-slate-500">{day}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">Attendance Log</h2>
          <div className="flex items-center gap-4">
            <div className="flex bg-slate-50 p-1 rounded-lg border border-slate-200">
              <button className="p-1.5 hover:bg-white hover:shadow-sm rounded-md transition-all">
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="px-3 py-1 flex items-center gap-2 text-xs font-bold text-slate-600">
                <CalendarIcon className="h-3 w-3" />
                {new Date().toLocaleString('default', { month: 'long', year: 'numeric' })}
              </span>
              <button className="p-1.5 hover:bg-white hover:shadow-sm rounded-md transition-all">
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
        <Table columns={columns} data={history} />
      </div>
    </div>
  );
}

