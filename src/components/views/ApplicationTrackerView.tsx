import React, { useState } from 'react';
import {
  Kanban,
  Plus,
  Building,
  Calendar,
  DollarSign,
  ArrowRight,
  MoreVertical,
  CheckCircle2,
  Clock,
  Trash2,
  X
} from 'lucide-react';
import { JobApplication, ApplicationStatus } from '../../types';

interface ApplicationTrackerViewProps {
  applications: JobApplication[];
  onUpdateApplicationStatus: (id: string, newStatus: ApplicationStatus) => void;
  onAddApplication: (app: JobApplication) => void;
  onDeleteApplication: (id: string) => void;
  isHighContrast: boolean;
}

const KANBAN_COLUMNS: { id: ApplicationStatus; title: string; color: string }[] = [
  { id: 'Saved', title: 'Saved & Reviewing', color: 'border-slate-700 bg-slate-800/40 text-slate-300' },
  { id: 'Applied', title: 'Applied', color: 'border-blue-500/40 bg-blue-950/20 text-blue-300' },
  { id: 'Assessment', title: 'Online Assessment', color: 'border-cyan-500/40 bg-cyan-950/20 text-cyan-300' },
  { id: 'Interview', title: 'Interview Stage', color: 'border-purple-500/40 bg-purple-950/20 text-purple-300' },
  { id: 'Offer', title: 'Offer Received', color: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300' },
  { id: 'Rejected', title: 'Archived / Rejected', color: 'border-rose-500/30 bg-rose-950/20 text-rose-300' }
];

export const ApplicationTrackerView: React.FC<ApplicationTrackerViewProps> = ({
  applications,
  onUpdateApplicationStatus,
  onAddApplication,
  onDeleteApplication,
  isHighContrast
}) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCompany, setNewCompany] = useState('');
  const [newSalary, setNewSalary] = useState('₹18 LPA');
  const [newNotes, setNewNotes] = useState('');
  const [newStatus, setNewStatus] = useState<ApplicationStatus>('Applied');

  const handleCreateApplication = () => {
    if (!newTitle.trim() || !newCompany.trim()) return;
    const newApp: JobApplication = {
      id: `app_${Date.now()}`,
      jobId: `job_custom_${Date.now()}`,
      jobTitle: newTitle,
      company: newCompany,
      status: newStatus,
      appliedDate: new Date().toISOString().split('T')[0],
      salaryOffered: newSalary,
      notes: newNotes
    };
    onAddApplication(newApp);
    setShowAddModal(false);
    setNewTitle('');
    setNewCompany('');
    setNewNotes('');
  };

  return (
    <div id="application-tracker-view" className="space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4 shadow-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                Recruitment Funnel
              </span>
              <span className="text-xs text-slate-400">Application Pipeline</span>
            </div>
            <h2 className="text-xl font-extrabold text-white mt-1 flex items-center space-x-2">
              <Kanban className="w-5 h-5 text-purple-400" />
              <span>Full-Lifecycle Application & Interview Tracker</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5 max-w-2xl">
              Manage your active recruitment pipelines, scheduled rounds, offer letters, and interview notes in a single organized Kanban board.
            </p>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center space-x-1.5 shadow-md shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add Application</span>
          </button>
        </div>
      </div>

      {/* Kanban Board Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-3 overflow-x-auto pb-4">
        {KANBAN_COLUMNS.map(col => {
          const colApps = applications.filter(a => a.status === col.id);

          return (
            <div
              key={col.id}
              className={`p-3 rounded-2xl border min-w-[220px] flex flex-col justify-between space-y-3 bg-slate-900/60 ${col.color}`}
            >
              <div className="space-y-3">
                {/* Column Header */}
                <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                  <span className="text-xs font-bold uppercase tracking-wider">{col.title}</span>
                  <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-md bg-slate-800 text-slate-300">
                    {colApps.length}
                  </span>
                </div>

                {/* Cards in Column */}
                <div className="space-y-2.5">
                  {colApps.map(app => (
                    <div
                      key={app.id}
                      className="p-3 rounded-xl bg-slate-800/90 border border-slate-700 text-xs space-y-2 shadow-sm"
                    >
                      <div>
                        <h4 className="font-bold text-white leading-tight">{app.jobTitle}</h4>
                        <p className="text-slate-400 text-[11px] flex items-center space-x-1 mt-0.5">
                          <Building className="w-3 h-3 text-slate-500" />
                          <span>{app.company}</span>
                        </p>
                      </div>

                      {app.salaryOffered && (
                        <p className="text-[11px] font-semibold text-emerald-400">
                          {app.salaryOffered}
                        </p>
                      )}

                      {app.interviewDate && (
                        <div className="p-1.5 rounded-lg bg-indigo-950/60 border border-indigo-500/30 text-[10px] text-indigo-300 flex items-center space-x-1">
                          <Clock className="w-3 h-3" />
                          <span>Round: {app.interviewDate}</span>
                        </div>
                      )}

                      {app.notes && (
                        <p className="text-[11px] text-slate-400 italic line-clamp-2">"{app.notes}"</p>
                      )}

                      {/* Status changer & delete */}
                      <div className="pt-2 border-t border-slate-700/60 flex items-center justify-between">
                        <select
                          value={app.status}
                          onChange={e => onUpdateApplicationStatus(app.id, e.target.value as ApplicationStatus)}
                          className="py-0.5 px-1.5 rounded bg-slate-900 border border-slate-700 text-[10px] text-slate-300 font-semibold"
                        >
                          <option value="Saved">Saved</option>
                          <option value="Applied">Applied</option>
                          <option value="Assessment">Assessment</option>
                          <option value="Interview">Interview</option>
                          <option value="Offer">Offer</option>
                          <option value="Rejected">Rejected</option>
                        </select>

                        <button
                          onClick={() => onDeleteApplication(app.id)}
                          className="p-1 text-slate-500 hover:text-rose-400"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Application Modal */}
      {showAddModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-md rounded-2xl bg-slate-900 border border-slate-700 p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-sm font-bold text-white">Add Opportunity to Application Tracker</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Role Title</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={e => setNewTitle(e.target.value)}
                  placeholder="e.g. AI Engineer"
                  className="w-full p-2 rounded-xl bg-slate-800 border border-slate-700 text-white"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Company Name</label>
                <input
                  type="text"
                  value={newCompany}
                  onChange={e => setNewCompany(e.target.value)}
                  placeholder="e.g. Databricks"
                  className="w-full p-2 rounded-xl bg-slate-800 border border-slate-700 text-white"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Compensation / Stipend</label>
                <input
                  type="text"
                  value={newSalary}
                  onChange={e => setNewSalary(e.target.value)}
                  placeholder="e.g. ₹22 LPA"
                  className="w-full p-2 rounded-xl bg-slate-800 border border-slate-700 text-white"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Initial Stage</label>
                <select
                  value={newStatus}
                  onChange={e => setNewStatus(e.target.value as ApplicationStatus)}
                  className="w-full p-2 rounded-xl bg-slate-800 border border-slate-700 text-white"
                >
                  <option value="Saved">Saved & Reviewing</option>
                  <option value="Applied">Applied</option>
                  <option value="Assessment">Online Assessment</option>
                  <option value="Interview">Interview</option>
                  <option value="Offer">Offer</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Personal Notes</label>
                <textarea
                  rows={3}
                  value={newNotes}
                  onChange={e => setNewNotes(e.target.value)}
                  placeholder="Referral contact or preparation focus..."
                  className="w-full p-2 rounded-xl bg-slate-800 border border-slate-700 text-white"
                />
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
              <button
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-400 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateApplication}
                className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md"
              >
                Save Application
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
