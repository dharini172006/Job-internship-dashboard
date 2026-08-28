import React, { useState } from 'react';
import {
  TrendingUp,
  Sparkles,
  Award,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  DollarSign,
  ArrowRight,
  Briefcase
} from 'lucide-react';
import { UserProfile } from '../../types';

interface CareerPathViewProps {
  userProfile: UserProfile;
  isHighContrast: boolean;
}

interface CareerStage {
  stage: string;
  experienceYears: string;
  salaryRangeLpa: string;
  focus: string;
  keyMilestones: string[];
  requiredSkills: string[];
  responsibilities: string[];
}

const AI_CAREER_TRACK: CareerStage[] = [
  {
    stage: 'Associate AI / Software Engineer',
    experienceYears: '0 - 2 Years',
    salaryRangeLpa: '₹14 - 22 LPA',
    focus: 'Execution, Clean Code & Foundational Microservices',
    keyMilestones: [
      'Deploy containerized REST APIs in production',
      'Implement RAG and semantic vector search integrations',
      'Write comprehensive unit and integration tests'
    ],
    requiredSkills: ['Python', 'FastAPI', 'PyTorch', 'Docker', 'PostgreSQL'],
    responsibilities: [
      'Implement sprint user stories under senior guidance',
      'Optimize data ingestion pipelines and database indexing'
    ]
  },
  {
    stage: 'Senior AI & Full-Stack Engineer',
    experienceYears: '2 - 5 Years',
    salaryRangeLpa: '₹28 - 45 LPA',
    focus: 'System Ownership, Fine-Tuning & Distributed Reliability',
    keyMilestones: [
      'Architect end-to-end agentic AI workflows',
      'Quantize and optimize open-source LLMs for <100ms latency',
      'Drive CI/CD automated deployments and canary releases'
    ],
    requiredSkills: ['Kubernetes', 'LLMs / LoRA', 'Distributed Caching (Redis)', 'System Design', 'React/TS'],
    responsibilities: [
      'Own mission-critical core microservices',
      'Mentor junior developers and participate in design reviews'
    ]
  },
  {
    stage: 'Staff AI Engineer / Tech Lead',
    experienceYears: '5 - 8 Years',
    salaryRangeLpa: '₹55 - 85 LPA',
    focus: 'Multi-System Architecture, Strategy & High-Throughput Scaling',
    keyMilestones: [
      'Scale enterprise platforms to millions of daily requests',
      'Lead company-wide AI infrastructure migrations',
      'Author technical RFCs and establish engineering governance'
    ],
    requiredSkills: ['Distributed Systems Architecture', 'Cloud Governance', 'Technical Leadership', 'Cost Optimization'],
    responsibilities: [
      'Set engineering roadmap and tech stack standards',
      'Lead cross-functional engineering squads'
    ]
  },
  {
    stage: 'Principal Architect / VP of AI',
    experienceYears: '8+ Years',
    salaryRangeLpa: '₹1.0 - 2.2 Cr+ PA',
    focus: 'Executive Vision, Business ROI & Industry Innovation',
    keyMilestones: [
      'Align engineering architecture with corporate revenue strategy',
      'Represent company at global technology conferences & patents',
      'Hire and build high-performing engineering divisions'
    ],
    requiredSkills: ['Executive Leadership', 'P&L Strategy', 'Patents & Novel AI Architectures'],
    responsibilities: [
      'Direct overall technology vision and R&D capital allocation',
      'Drive executive boardroom strategy'
    ]
  }
];

export const CareerPathView: React.FC<CareerPathViewProps> = ({
  userProfile,
  isHighContrast
}) => {
  const [selectedStageIdx, setSelectedStageIdx] = useState(0);
  const activeStage = AI_CAREER_TRACK[selectedStageIdx];

  return (
    <div id="career-path-view" className="space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4 shadow-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                Long-Term Trajectory
              </span>
              <span className="text-xs text-slate-400">10-Year Career Operating Map</span>
            </div>
            <h2 className="text-xl font-extrabold text-white mt-1 flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-indigo-400" />
              <span>Career Path Progression & Milestone Predictor</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5 max-w-2xl">
              Visualize your step-by-step progression from Associate Engineer to Staff Architect, including compensation milestones and required architectural breakthroughs.
            </p>
          </div>
        </div>

        {/* Stepper Timeline Navigation */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
          {AI_CAREER_TRACK.map((stage, idx) => {
            const isActive = idx === selectedStageIdx;
            return (
              <button
                key={idx}
                onClick={() => setSelectedStageIdx(idx)}
                className={`p-4 rounded-xl border text-left transition-all ${
                  isActive
                    ? 'bg-indigo-600/30 border-indigo-500 text-white shadow-md ring-1 ring-indigo-500'
                    : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <span className="text-[10px] font-bold uppercase tracking-wider block text-indigo-400">
                  Stage {idx + 1} • {stage.experienceYears}
                </span>
                <p className="text-xs font-bold text-white mt-1 leading-snug truncate">{stage.stage}</p>
                <p className="text-xs font-extrabold text-emerald-400 mt-1">{stage.salaryRangeLpa}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Stage Detail Card */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-6 shadow-xl">
        <div className="flex items-start justify-between pb-4 border-b border-slate-800">
          <div>
            <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300">
              {activeStage.experienceYears} Experience Horizon
            </span>
            <h3 className="text-xl font-extrabold text-white mt-2">{activeStage.stage}</h3>
            <p className="text-xs text-slate-300 mt-1">{activeStage.focus}</p>
          </div>

          <div className="text-right">
            <span className="text-xs text-slate-400 font-semibold block">Market Compensation Benchmark</span>
            <span className="text-2xl font-extrabold text-emerald-400">{activeStage.salaryRangeLpa}</span>
          </div>
        </div>

        {/* Milestones & Requirements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Key Milestones */}
          <div className="p-5 rounded-xl bg-slate-800/60 border border-slate-700 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-300 flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Key Career Milestones to Advance</span>
            </h4>
            <ul className="space-y-2 text-xs text-slate-200">
              {activeStage.keyMilestones.map((m, i) => (
                <li key={i} className="flex items-start space-x-2">
                  <span className="text-indigo-400 font-bold">•</span>
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Required Skills */}
          <div className="p-5 rounded-xl bg-slate-800/60 border border-slate-700 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-300 flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>Essential Technical & Architectural Arsenal</span>
            </h4>
            <div className="flex flex-wrap gap-2">
              {activeStage.requiredSkills.map((s, i) => (
                <span
                  key={i}
                  className="text-xs px-3 py-1 rounded-lg bg-slate-900 text-slate-200 border border-slate-700 font-semibold"
                >
                  {s}
                </span>
              ))}
            </div>

            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 pt-3">
              Core Responsibilities
            </h4>
            <ul className="space-y-1 text-xs text-slate-300">
              {activeStage.responsibilities.map((r, i) => (
                <li key={i} className="flex items-start space-x-2">
                  <span className="text-slate-500">•</span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
