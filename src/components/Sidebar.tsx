import React from 'react';
import {
  LayoutDashboard,
  Briefcase,
  GraduationCap,
  Kanban,
  Target,
  BookOpen,
  Scale,
  TrendingUp,
  Mic,
  FileText,
  Users,
  BarChart3,
  Database,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onSelectTab: (tab: string) => void;
  isHighContrast: boolean;
  jobsCount: number;
  internshipsCount: number;
  appsCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  isHighContrast,
  jobsCount,
  internshipsCount,
  appsCount
}) => {
  const NAV_SECTIONS = [
    {
      group: 'OVERVIEW',
      items: [
        { id: 'dashboard', label: 'Overview Dashboard', icon: LayoutDashboard, badge: null }
      ]
    },
    {
      group: 'DISCOVERY & MATCHING',
      items: [
        { id: 'jobs', label: 'Job Discovery & Match', icon: Briefcase, badge: jobsCount },
        { id: 'internships', label: 'Internship Discovery', icon: GraduationCap, badge: internshipsCount },
        { id: 'applications', label: 'Application Tracker', icon: Kanban, badge: appsCount }
      ]
    },
    {
      group: 'CAREER INTELLIGENCE',
      items: [
        { id: 'skillgap', label: 'Skill Gap Analyzer', icon: Target, badge: 'AI' },
        { id: 'learning', label: 'Learning Path Engine', icon: BookOpen, badge: null },
        { id: 'salary-happiness', label: 'Salary vs Happiness', icon: Scale, badge: 'Unique' },
        { id: 'career-path', label: 'Career Path Predictor', icon: TrendingUp, badge: null }
      ]
    },
    {
      group: 'AI COPILOT & PREPARATION',
      items: [
        { id: 'interview', label: 'AI Interview Simulator', icon: Mic, badge: 'Voice' },
        { id: 'resume', label: 'AI Resume Builder & ATS', icon: FileText, badge: '94%' },
        { id: 'mentors', label: 'AI Mentor Matching', icon: Users, badge: null }
      ]
    },
    {
      group: 'ANALYTICS & SYSTEM',
      items: [
        { id: 'market', label: 'Market Intelligence', icon: BarChart3, badge: null },
        { id: 'system-db', label: 'DB Schema & Ingestion', icon: Database, badge: 'Postgres' }
      ]
    }
  ];

  return (
    <aside
      id="main-app-sidebar"
      className={`w-64 shrink-0 border-r flex flex-col justify-between overflow-y-auto transition-colors hidden md:flex ${
        isHighContrast
          ? 'bg-black border-yellow-400 text-yellow-300'
          : 'bg-slate-900/60 border-slate-800 text-slate-300'
      }`}
    >
      <div className="p-4 space-y-6">
        {NAV_SECTIONS.map((section, sIdx) => (
          <div key={sIdx} className="space-y-1">
            <h3 className="px-3 text-[10px] font-bold tracking-wider text-slate-500 uppercase">
              {section.group}
            </h3>
            <div className="space-y-0.5 pt-1">
              {section.items.map(item => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    id={`sidebar-nav-${item.id}`}
                    onClick={() => onSelectTab(item.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all group ${
                      isActive
                        ? isHighContrast
                          ? 'bg-yellow-400 text-black font-bold border border-yellow-300'
                          : 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 shadow-sm'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <Icon
                        className={`w-4 h-4 transition-colors ${
                          isActive ? 'text-indigo-400' : 'text-slate-500 group-hover:text-slate-300'
                        }`}
                      />
                      <span>{item.label}</span>
                    </div>

                    {item.badge !== null && (
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded-md font-semibold ${
                          isActive
                            ? 'bg-indigo-500/30 text-indigo-200'
                            : 'bg-slate-800 text-slate-400 border border-slate-700/60'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Footer System Status Banner */}
      <div className="p-4 border-t border-slate-800/80 bg-slate-950/40">
        <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1">
          <div className="flex items-center space-x-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="font-medium text-slate-300">Live Ingestion Active</span>
          </div>
          <span className="text-[10px] text-slate-500">v2.6 Enterprise</span>
        </div>
        <p className="text-[10px] text-slate-500 leading-tight">
          Normalized Postgres DDL & Multi-source Ingestion Adapters Ready
        </p>
      </div>
    </aside>
  );
};
