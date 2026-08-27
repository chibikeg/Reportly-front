import { useEffect, useState, useRef } from 'react';
import api from '../api/axios';
import {
  Plus, FileText, RefreshCw, Download, Eye, X, Mail, Calendar,
} from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';

export default function Reports() {
  const [reports, setReports] = useState([]);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [viewReport, setViewReport] = useState(null);
  const [form, setForm] = useState({ title: '', clientId: '' });
  const reportRef = useRef();

  const fetchData = async () => {
    try {
      const [reportsRes, clientsRes] = await Promise.all([
        api.get('/reports'),
        api.get('/clients'),
      ]);
      setReports(reportsRes.data);
      setClients(clientsRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/reports', form);
      setShowModal(false);
      setForm({ title: '', clientId: '' });
      fetchData();
    } catch (err) {
      alert('Failed to create report');
    }
  };

  const handleGenerate = async (id) => {
    try {
      await api.post(`/reports/${id}/generate`);
      fetchData();
    } catch (err) {
      alert('Failed to generate');
    }
  };

  const handleSend = async (id) => {
    try {
      await api.post(`/reports/${id}/send`);
      alert('Report emailed successfully!');
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to send email');
    }
  };

  const handleSchedule = async (id) => {
    const schedule = prompt('Enter cron (e.g. 0 9 * * 1 for every Monday 9am):', '0 9 * * 1');
    if (!schedule) return;
    try {
      await api.post(`/reports/${id}/schedule`, { schedule });
      alert('Report scheduled!');
      fetchData();
    } catch (err) {
      alert('Failed to schedule');
    }
  };

  const handleDownloadPDF = async () => {
    if (!reportRef.current) return;
    const canvas = await html2canvas(reportRef.current, {
      scale: 2,
      backgroundColor: '#ffffff',
    });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const width = pdf.internal.pageSize.getWidth();
    const height = (canvas.height * width) / canvas.width;
    pdf.addImage(imgData, 'PNG', 0, 0, width, height);
    pdf.save(`${viewReport.title}.pdf`);
  };

  if (loading) {
    return <div className="p-10 text-slate-500 dark:text-slate-400">Loading reports...</div>;
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            Reports
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Generate, schedule and deliver client reports
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-indigo-700 transition shadow-sm"
        >
          <Plus size={18} />
          New Report
        </button>
      </div>

      <div className="space-y-3">
        {reports.map((report) => (
          <div
            key={report.id}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex items-center justify-between shadow-sm hover:shadow-md transition"
          >
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 bg-indigo-50 dark:bg-indigo-500/10 rounded-xl flex items-center justify-center">
                <FileText className="text-indigo-600 dark:text-indigo-400" size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  {report.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                  {report.client?.name} ·{' '}
                  <span
                    className={
                      report.status === 'generated' || report.status === 'sent'
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-amber-600 dark:text-amber-400'
                    }
                  >
                    {report.status}
                  </span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {report.status !== 'draft' && (
                <button
                  onClick={() => setViewReport(report)}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition"
                >
                  <Eye size={14} />
                  View
                </button>
              )}
              <button
                onClick={() => handleGenerate(report.id)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition"
              >
                <RefreshCw size={14} />
                Generate
              </button>
              <button
                onClick={() => handleSend(report.id)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition"
              >
                <Mail size={14} />
                Email
              </button>
              <button
                onClick={() => handleSchedule(report.id)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition"
              >
                <Calendar size={14} />
                Schedule
              </button>
            </div>
          </div>
        ))}

        {reports.length === 0 && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-16 text-center">
            <div className="w-14 h-14 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="text-slate-400" size={24} />
            </div>
            <p className="font-medium text-slate-700 dark:text-slate-300">No reports yet</p>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Create your first report to get started
            </p>
          </div>
        )}
      </div>

      {/* Create Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl w-full max-w-md border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-800">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                Create New Report
              </h2>
            </div>
            <form onSubmit={handleCreate} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Title *
                </label>
                <input
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition"
                  placeholder="Monthly Performance Report"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Client *
                </label>
                <select
                  value={form.clientId}
                  onChange={(e) => setForm({ ...form, clientId: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition"
                  required
                >
                  <option value="">Select a client</option>
                  {clients.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition"
                >
                  Create Report
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Report Modal */}
      {viewReport && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-auto border border-slate-200 dark:border-slate-800 shadow-xl">
            <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-slate-800 sticky top-0 bg-white dark:bg-slate-900 z-10">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                {viewReport.title}
              </h2>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleDownloadPDF}
                  className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition"
                >
                  <Download size={16} />
                  Download PDF
                </button>
                <button
                  onClick={() => setViewReport(null)}
                  className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition"
                >
                  <X size={20} className="text-slate-500" />
                </button>
              </div>
            </div>

            <div ref={reportRef} className="p-8 bg-white text-slate-900">
              {/* PDF content stays light for clean export */}
              <div className="flex justify-between items-start mb-8 pb-6 border-b">
                <div>
                  <h1 className="text-2xl font-bold text-indigo-600">Reportly</h1>
                  <p className="text-sm text-slate-500 mt-1">Agency Performance Report</p>
                </div>
                <div className="text-right text-sm text-slate-600">
                  <p className="font-medium">{viewReport.client?.name}</p>
                  <p>{new Date().toLocaleDateString()}</p>
                </div>
              </div>

              {viewReport.data && (
                <>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
                    {[
                      ['Sessions', viewReport.data.sessions],
                      ['Users', viewReport.data.users],
                      ['Bounce Rate', `${viewReport.data.bounceRate}%`],
                      ['Conversions', viewReport.data.conversions],
                      ['Revenue', `$${viewReport.data.revenue?.toLocaleString()}`],
                    ].map(([label, value]) => (
                      <div key={label} className="bg-slate-50 p-4 rounded-xl">
                        <p className="text-xs text-slate-500">{label}</p>
                        <p className="text-xl font-bold mt-1">{value}</p>
                      </div>
                    ))}
                  </div>

                  <div className="h-64 mb-6">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={[
                          { name: 'Sessions', value: viewReport.data.sessions },
                          { name: 'Users', value: viewReport.data.users },
                          { name: 'Conversions', value: viewReport.data.conversions },
                        ]}
                      >
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="value" fill="#4f46e5" radius={[6, 6, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}