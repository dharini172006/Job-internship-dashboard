import React, { useState, useMemo } from 'react';
import {
  Target,
  Sparkles,
  Zap,
  BookOpen,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Clock,
  TrendingUp,
  Sliders,
  ChevronRight
} from 'lucide-react';
import { UserProfile, JobRecord, SkillGapAnalysis } from '../../types';
import { CareerAiEngine } from '../../services/aiServices';

interface SkillGapViewProps {
  userProfile: UserProfile;
  jobs: JobRecord[];
  onNavigateTab: (tab: string) => void;
  onSelectLearningSkill: (skillName: string) => void;
  isHighContrast: boolean;
}

export const SkillGapView: React.FC<SkillGapViewProps> = ({
  userProfile,
  jobs,
  onNavigateTab,
  onSelectLearningSkill,
  isHighContrast
}) => {
  const [targetRole, setTargetRole] = useState<string>('AI & Machine Learning Engineer');

  // Simulated what-if boost state
  const [simulatedSkills, setSimulatedSkills] = useState<Record<string, number>>({});

  const analysis: SkillGapAnalysis = useMemo(() => {
    // Merge simulated proficiencies if any
    const simulatedProfile: UserProfile = {
      ...userProfile,
      technicalSkills: userProfile.technicalSkills.map(s => ({
        ...s,
        proficiency: simulatedSkills[s.name] !== undefined ? simulatedSkills[s.name] : s.proficiency
      }))
    };
    return CareerAiEngine.generateSkillGapAnalysis(simulatedProfile, targetRole, jobs);
  }, [userProfile, targetRole, jobs, simulatedSkills]);

  const handleSimulateMastery = (skillName: string) => {
    setSimulatedSkills(prev => ({
      ...prev,
      [skillName]: 90
    }));
  };

  const handleResetSimulation = () => {
    setSimulatedSkills({});
  };

  const hasSimulation = Object.keys(simulatedSkills).length > 0;

  return (
    <div id="skill-gap-view" className="space-y-6">
      {/* Top Banner & Target Role Selector */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4 shadow-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                AI Gap Engine
              </span>
              <span className="text-xs text-slate-400">Target Role Intelligence</span>
            </div>
            <h2 className="text-xl font-extrabold text-white mt-1 flex items-center space-x-2">
              <Target className="w-5 h-5 text-indigo-400" />
              <span>Skill Gap & Industry Readiness Analyzer</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5 max-w-2xl">
              Compare your current verified profile against market expectations for your target role to prioritize what to learn next.
            </p>
          </div>

          {/* Target Role Dropdown */}
          <div className="w-full md:w-72">
            <label className="block text-[11px] font-semibold text-slate-400 mb-1">Target Dream Role</label>
            <select
              value={targetRole}
              onChange={e => {
                setTargetRole(e.target.value);
                setSimulatedSkills({});
              }}
              className="w-full py-2 px-3 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs font-semibold focus:ring-2 focus:ring-indigo-500"
            >
              <option value="AI & Machine Learning Engineer">AI & Machine Learning Engineer</option>
              <option value="Full-Stack Developer">Full-Stack Software Engineer</option>
              <option value="DevOps & Cloud Architect">DevOps & Cloud Engineer</option>
              <option value="Data Scientist">Data Scientist & Analytics</option>
              <option value="Distributed Systems Backend">Distributed Systems Backend</option>
            </select>
          </div>
        </div>

        {/* Executive Summary Card */}
        <div className="p-4 rounded-xl bg-indigo-950/40 border border-indigo-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <span className="text-xs font-bold text-indigo-300">AI Compatibility Verdict</span>
              {hasSimulation && (
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30">
                  Simulation Mode Active
                </span>
              )}
            </div>
            <p className="text-xs text-slate-200">{analysis.summary}</p>
          </div>

          <div className="flex items-center space-x-4 shrink-0">
            <div className="text-right">
              <span className="text-2xl font-extrabold text-white">{analysis.matchScore}%</span>
              <p className="text-[10px] text-slate-400 font-semibold">Role Fit Score</p>
            </div>
            {hasSimulation && (
              <button
                onClick={handleResetSimulation}
                className="text-xs px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700"
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Interactive What-If Simulation Helper */}
      <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-center justify-between text-xs">
        <div className="flex items-center space-x-2">
          <Zap className="w-4 h-4 text-amber-400" />
          <span className="text-slate-300">
            <strong>Interactive "What-If" Simulator:</strong> Click any skill below to test how acquiring it increases your role fit and salary potential.
          </span>
        </div>
      </div>

      {/* Priority Skill Gaps Grid */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-white flex items-center justify-between">
          <span>Prioritized Technical Skills Breakdown ({analysis.skillPriorities.length})</span>
          <span className="text-xs text-slate-400 font-normal">Sorted by Market Demand & Impact</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {analysis.skillPriorities.map(item => {
            const isHigh = item.priority === 'High';
            const isMedium = item.priority === 'Medium';
            const isMastered = item.currentProficiency >= 75;

            return (
              <div
                key={item.skillName}
                className={`p-5 rounded-2xl border transition-all space-y-4 ${
                  isMastered
                    ? 'bg-slate-900/60 border-slate-800'
                    : isHigh
                    ? 'bg-amber-950/20 border-amber-500/40 shadow-sm'
                    : 'bg-slate-900/80 border-slate-800'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span
                        className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-md ${
                          isMastered
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                            : isHigh
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                            : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {isMastered ? 'Mastered' : `${item.priority} Priority Gap`}
                      </span>
                      <span className="text-[11px] text-slate-500">{item.category}</span>
                    </div>
                    <h4 className="text-base font-bold text-white mt-1">{item.skillName}</h4>
                  </div>

                  <div className="text-right">
                    <span className="text-xs font-bold text-cyan-400">{item.marketDemandPercentage}%</span>
                    <p className="text-[10px] text-slate-400 font-medium">Market Demand</p>
                  </div>
                </div>

                {/* Proficiency Visual Comparison */}
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-slate-400">Current Level: {item.currentProficiency}%</span>
                    <span className="text-indigo-400 font-semibold">Target Required: {item.requiredProficiency}%</span>
                  </div>

                  {/* Dual Bar */}
                  <div className="relative w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    {/* Required Target Marker */}
                    <div
                      className="absolute top-0 bottom-0 bg-slate-700 opacity-60"
                      style={{ width: `${item.requiredProficiency}%` }}
                    />
                    {/* User Level */}
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        item.currentProficiency >= item.requiredProficiency
                          ? 'bg-emerald-500'
                          : isHigh
                          ? 'bg-amber-500'
                          : 'bg-indigo-500'
                      }`}
                      style={{ width: `${item.currentProficiency}%` }}
                    />
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">{item.recommendedAction}</p>

                {/* Card Action Strip */}
                <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-1.5 text-slate-400">
                    <Clock className="w-3.5 h-3.5 text-slate-500" />
                    <span>~{item.estimatedLearningHours} hrs to bridge</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    {!isMastered && (
                      <button
                        onClick={() => handleSimulateMastery(item.skillName)}
                        title="Simulate mastering this skill"
                        className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] font-semibold"
                      >
                        + Test Boost
                      </button>
                    )}

                    <button
                      onClick={() => {
                        onSelectLearningSkill(item.skillName);
                        onNavigateTab('learning');
                      }}
                      className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs flex items-center space-x-1 shadow-sm"
                    >
                      <span>Open Roadmap</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
