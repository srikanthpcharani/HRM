'use client';

import React, { useState, useEffect } from 'react';
import Table from '@/components/ui/Table';
import Modal from '@/components/ui/Modal';
import { 
  Plus, 
  Search, 
  MoreVertical, 
  Edit2, 
  Trash2, 
  UserPlus,
  Filter,
  Save,
  XCircle
} from 'lucide-react';
import { motion } from 'framer-motion';
import api from '@/lib/axios';

interface Employee {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  status: 'Active' | 'On Leave' | 'Inactive';
  phone?: string;
}

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentEmployee, setCurrentEmployee] = useState<any | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dob: '',
    gender: 'Male',
    address: '',
    department: 'Engineering',
    designation: '',
    employeeType: 'Full-time',
    dateofjoin: '',
    salary: ''
  });

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const response = await api.post('/getemp');
      if (response.data && response.data.message) {
        const data = JSON.parse(response.data.message);
        const mappedData = data.map((item: any) => ({
          id: item.uid || item.employeeid,
          name: item.employeeData?.firstName + ' ' + (item.employeeData?.lastName || ''),
          email: item.employeeData?.email,
          role: item.employeeData?.designation,
          department: item.employeeData?.department,
          status: item.status === 'active' ? 'Active' : 'Inactive',
          phone: item.employeeData?.phone
        }));
        setEmployees(mappedData);
      }
    } catch (error) {
      console.error('Error fetching employees:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (emp: any = null) => {
    if (emp) {
      // Find original data if possible or use mapped data
      setCurrentEmployee(emp);
      const [firstName, ...lastName] = emp.name.split(' ');
      setFormData({
        firstName: firstName || '',
        lastName: lastName.join(' ') || '',
        email: emp.email || '',
        phone: emp.phone || '',
        dob: '', // Not in mapped data currently
        gender: 'Male',
        address: '',
        department: emp.department || 'Engineering',
        designation: emp.role || '',
        employeeType: 'Full-time',
        dateofjoin: '',
        salary: ''
      });
    } else {
      setCurrentEmployee(null);
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        dob: '',
        gender: 'Male',
        address: '',
        department: 'Engineering',
        designation: '',
        employeeType: 'Full-time',
        dateofjoin: '',
        salary: ''
      });
    }
    setIsModalOpen(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (currentEmployee) {
        // Update Logic
        await api.put(`/update/${currentEmployee.id}`, formData);
        alert('Employee updated successfully');
      } else {
        // Create Logic
        await api.post('/employees', formData);
        alert('Employee created successfully');
      }
      setIsModalOpen(false);
      fetchEmployees();
    } catch (error: any) {
      console.error('Error saving employee:', error);
      alert('Error: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  const filteredEmployees = employees.filter(emp => 
    emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const columns: any[] = [
    {
      header: 'Employee',
      accessor: (emp: Employee) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold uppercase">
            {emp.name.charAt(0)}
          </div>
          <div>
            <p className="font-semibold text-slate-900">{emp.name}</p>
            <p className="text-xs text-slate-500">{emp.email}</p>
          </div>
        </div>
      ),
    },
    { header: 'Department', accessor: 'department' },
    { header: 'Designation', accessor: 'role' },
    {
      header: 'Status',
      accessor: (emp: Employee) => (
        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
          emp.status === 'Active' ? 'bg-green-100 text-green-700' :
          emp.status === 'On Leave' ? 'bg-orange-100 text-orange-700' :
          'bg-slate-100 text-slate-700'
        }`}>
          {emp.status}
        </span>
      ),
    },
    {
      header: 'Actions',
      accessor: (emp: Employee) => (
        <div className="flex items-center gap-2">
          <button 
            onClick={() => handleOpenModal(emp)}
            className="p-2 hover:bg-blue-50 text-slate-400 hover:text-blue-600 rounded-lg transition-colors"
          >
            <Edit2 className="h-4 w-4" />
          </button>
          <button className="p-2 hover:bg-red-50 text-slate-400 hover:text-red-600 rounded-lg transition-colors">
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 font-sans">Employees Management</h1>
          <p className="text-slate-500 font-sans">Manage your workforce, roles and departments.</p>
        </div>
        
        <button 
          onClick={() => handleOpenModal()}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl flex items-center gap-2 font-bold shadow-lg shadow-blue-500/20 transition-all font-sans"
        >
          <UserPlus className="h-5 w-5" />
          Add New Employee
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name, email or role..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all font-sans"
          />
        </div>
        <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition-colors flex items-center gap-2 text-sm font-sans">
          <Filter className="h-4 w-4" />
          Filters
        </button>
      </div>

      <Table columns={columns} data={filteredEmployees} isLoading={loading} />

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={currentEmployee ? 'Edit Employee Details' : 'Registration - Add New Employee'}
      >
        <form onSubmit={handleSubmit} className="space-y-6 max-h-[70vh] overflow-y-auto px-1">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">First Name</label>
              <input 
                type="text" 
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                className="w-full bg-white border border-slate-300 rounded-xl p-3 text-sm text-slate-950 focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all placeholder:text-slate-500 shadow-sm" 
                placeholder="John"
                required
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Last Name</label>
              <input 
                type="text" 
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
                className="w-full bg-white border border-slate-300 rounded-xl p-3 text-sm text-slate-950 focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all placeholder:text-slate-500 shadow-sm" 
                placeholder="Doe"
                required
              />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Email Address</label>
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full bg-white border border-slate-300 rounded-xl p-3 text-sm text-slate-950 focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all placeholder:text-slate-500 shadow-sm" 
                placeholder="john@nexi5.com"
                required
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Phone Number</label>
              <input 
                type="tel" 
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full bg-white border border-slate-300 rounded-xl p-3 text-sm text-slate-950 focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all placeholder:text-slate-500 shadow-sm" 
                placeholder="+1 234 567 890"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Department</label>
              <select 
                name="department"
                value={formData.department}
                onChange={handleInputChange}
                className="w-full bg-white border border-slate-300 rounded-xl p-3 text-sm text-slate-950 focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all appearance-none shadow-sm"
              >
                <option>Engineering</option>
                <option>Human Resources</option>
                <option>Design</option>
                <option>Marketing</option>
                <option>Finance</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Designation</label>
              <input 
                type="text" 
                name="designation"
                value={formData.designation}
                onChange={handleInputChange}
                className="w-full bg-white border border-slate-300 rounded-xl p-3 text-sm text-slate-950 focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all placeholder:text-slate-500 shadow-sm" 
                placeholder="Software Engineer"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Date of Birth</label>
              <input 
                type="date" 
                name="dob"
                value={formData.dob}
                onChange={handleInputChange}
                className="w-full bg-white border border-slate-300 rounded-xl p-3 text-sm text-slate-950 focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all shadow-sm" 
                required
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Joining Date</label>
              <input 
                type="date" 
                name="dateofjoin"
                value={formData.dateofjoin}
                onChange={handleInputChange}
                className="w-full bg-white border border-slate-300 rounded-xl p-3 text-sm text-slate-950 focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all shadow-sm" 
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Monthly Salary</label>
              <input 
                type="number" 
                name="salary"
                value={formData.salary}
                onChange={handleInputChange}
                className="w-full bg-white border border-slate-300 rounded-xl p-3 text-sm text-slate-950 focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all placeholder:text-slate-500 shadow-sm" 
                placeholder="5000"
                required
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Employment Type</label>
              <select 
                name="employeeType"
                value={formData.employeeType}
                onChange={handleInputChange}
                className="w-full bg-white border border-slate-300 rounded-xl p-3 text-sm text-slate-950 focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all appearance-none shadow-sm"
              >
                <option>Full-time</option>
                <option>Part-time</option>
                <option>Contract</option>
                <option>Intern</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Address</label>
            <textarea 
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              rows={2}
              className="w-full bg-white border border-slate-300 rounded-xl p-3 text-sm text-slate-950 focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all placeholder:text-slate-500 resize-none shadow-sm" 
              placeholder="123 Street Name, City, Country"
            />
          </div>

          <div className="pt-2 flex gap-3">
            <button 
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="flex-1 px-4 py-3 bg-slate-100 text-slate-600 font-bold rounded-xl hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
            >
              <XCircle className="h-4 w-4" />
              Cancel
            </button>
            <button 
              type="submit"
              disabled={loading}
              className="flex-1 px-4 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Save className="h-4 w-4" />
              {loading ? 'Processing...' : (currentEmployee ? 'Update Profile' : 'Register Employee')}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
