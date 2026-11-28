import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import {
  Lock,
  RefreshCw,
  ArrowLeft,
  CheckCircle2,
  Mail,
  Phone,
  Building2,
  Eye,
  EyeOff,
  Trash2,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

const API_BASE = import.meta.env.VITE_API_URL || '';

const AdminDashboard = () => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState('');

  const fetchInquiries = async (adminPass) => {
    setLoading(true);
    setError('');
    try {
      const res = await axios.get(`${API_BASE}/api/inquiries`, {
        headers: { 'x-admin-password': adminPass.trim() },
      });
      if (res.data.success) {
        setInquiries(res.data.data);
        setAuthenticated(true);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid Admin Password');
      setAuthenticated(false);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    fetchInquiries(password);
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await axios.patch(
        `${API_BASE}/api/inquiries/${id}/status`,
        { status: newStatus },
        { headers: { 'x-admin-password': password.trim() } }
      );
      setInquiries((prev) =>
        prev.map((item) => (item._id === id ? { ...item, status: newStatus } : item))
      );
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const handleDeleteInquiry = async (id, name) => {
    const confirmed = window.confirm(
      `Are you sure you want to permanently delete the inquiry from "${name}"?`
    );
    if (!confirmed) return;

    setDeletingId(id);
    try {
      await axios.delete(`${API_BASE}/api/inquiries/${id}`, {
        headers: { 'x-admin-password': password.trim() },
      });
      setInquiries((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      alert('Failed to delete inquiry');
    } finally {
      setDeletingId(null);
    }
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
        <div className="bg-white max-w-md w-full rounded-2xl shadow-xl border border-slate-200 p-8">
          <div className="w-12 h-12 rounded-xl bg-[#0B2545] text-[#D99B26] flex items-center justify-center mb-5">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-extrabold text-[#0B2545]">Trade Desk Admin Login</h1>
          <p className="mt-1 text-sm text-slate-500">{COMPANY_INFO.legalName}</p>

          {error && (
            <div className="mt-4 p-3 rounded bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Admin Access Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter Trade Desk Password"
                  className="w-full pl-4 pr-11 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0B2545]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-[#0B2545] cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#0B2545] hover:bg-[#133866] text-white font-bold text-sm py-3 rounded-lg transition-colors cursor-pointer"
            >
              {loading ? 'Verifying...' : 'Access Inquiries Dashboard'}
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-slate-100 text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#0B2545]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Public Website</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Admin Top Header */}
      <header className="bg-[#0B2545] text-white py-4 shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-lg font-extrabold">{COMPANY_INFO.legalName} — Trade Inquiries</h1>
            <p className="text-xs text-[#D99B26]">Total Leads Recorded: {inquiries.length}</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => fetchInquiries(password)}
              className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-xs font-semibold px-3.5 py-2 rounded cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Refresh</span>
            </button>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 bg-[#D99B26] text-[#0B2545] text-xs font-bold px-3.5 py-2 rounded"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>View Website</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Inquiries List */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {inquiries.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center border border-slate-200">
            <CheckCircle2 className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-600 font-semibold">No inquiries received yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {inquiries.map((lead) => (
              <div
                key={lead._id}
                className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6"
              >
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="bg-[#0B2545] text-[#D99B26] text-xs font-bold px-3 py-1 rounded">
                      {lead.serviceCategory}
                    </span>
                    <span className="text-xs text-slate-400">
                      {new Date(lead.createdAt).toLocaleString('en-IN')}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-slate-900">
                    {lead.fullName}{' '}
                    {lead.companyName && (
                      <span className="text-sm font-medium text-slate-500">
                        ({lead.companyName})
                      </span>
                    )}
                  </h3>

                  <div className="flex flex-wrap gap-4 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5 text-[#0B2545]" /> {lead.email}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-[#0B2545]" /> {lead.phone}
                    </span>
                    {lead.shipmentRoute && lead.shipmentRoute !== 'Not Specified' && (
                      <span className="inline-flex items-center gap-1 font-semibold text-[#0B2545]">
                        <Building2 className="w-3.5 h-3.5" /> Route: {lead.shipmentRoute}
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-sm text-slate-700 bg-slate-50 p-3 rounded-lg border-l-4 border-[#D99B26]">
                    {lead.message}
                  </p>
                </div>

                {/* Status Selector & Delete Action */}
                <div className="lg:w-48 shrink-0 space-y-2.5">
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                      Lead Status
                    </label>
                    <select
                      value={lead.status}
                      onChange={(e) => handleStatusChange(lead._id, e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-semibold text-[#0B2545] bg-white"
                    >
                      <option value="New">New</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Quoted">Quoted</option>
                      <option value="Closed">Closed</option>
                    </select>
                  </div>

                  <button
                    type="button"
                    disabled={deletingId === lead._id}
                    onClick={() => handleDeleteInquiry(lead._id, lead.fullName)}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{deletingId === lead._id ? 'Deleting...' : 'Delete Lead'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;