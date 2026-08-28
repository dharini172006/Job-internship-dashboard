import React, { useState } from 'react';
import {
  BookOpen,
  Sparkles,
  CheckCircle2,
  Circle,
  ExternalLink,
  Flame,
  Award,
  ArrowRight,
  Clock,
  Code2,
  Video,
  FileText,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { LearningPath, UserProfile } from '../../types';
import { INITIAL_LEARNING_PATHS } from '../../data/mockDataset';

interface LearningPathViewProps {
  userProfile: UserProfile;
  onUpdateUserXp: (xpDelta: number) => void;
  selectedSkill?: string;
  isHighContrast: boolean;
}

export const LearningPathView: React.FC<LearningPathViewProps> = ({
  userProfile,
  onUpdateUserXp,
  selectedSkill,
  isHighContrast
}) => {
  const [learningPaths, setLearningPaths] = useState<LearningPath[]>(INITIAL_LEARNING_PATHS);
  const [activePathId, setActivePathId] = useState<string>(
    learningPaths.find(p => p.skillName.toLowerCase() === (selectedSkill || '').toLowerCase())?.id || learningPaths[0].id
  );
  const [expandedModuleId, setExpandedModuleId] = useState<string | null>(null);

  const currentPath = learningPaths.find(p => p.id === activePathId) || learningPaths[0];

  const handleToggleModuleComplete = (moduleId: string, xpReward: number) => {
    const updated = learningPaths.map(p => {
      if (p.id === currentPath.id) {
        const newModules = p.modules.map(m => {
          if (m.id === moduleId) {
            const nextState = !m.completed;
            if (nextState) {
              // Trigger confetti celebration
              confetti({
                particleCount: 80,
                spread: 60,
                origin: { y: 0.7 }
              });
              onUpdateUserXp(xpReward);
            }
            return { ...m, completed: nextState };
          }
          return m;
        });

        return { ...p, modules: newModules };
      }
      return p;
    });

    setLearningPaths(updated);
  };

  const completedModulesCount = currentPath.modules.filter(m => m.completed).length;
  const currentProgressPercentage = Math.round(
    (completedModulesCount / (currentPath.modules.length || 1)) * 100
  );

  return (
    <div id="learning-path-view" className="space-y-6">
      {/* Top Banner */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4 shadow-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                Personalized Roadmaps
              </span>
              <span className="text-xs text-slate-400">Targeted Skill Bridges</span>
            </div>
            <h2 className="text-xl font-extrabold text-white mt-1 flex items-center space-x-2">
              <BookOpen className="w-5 h-5 text-cyan-400" />
              <span>Personalized Learning Path Engine</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5 max-w-2xl">
              Curated, step-by-step masterclasses designed to close your critical skill gaps with hands-on projects and instant verified credentials.
            </p>
          </div>

          {/* Gamification Milestone */}
          <div className="flex items-center space-x-3 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-300">
            <Flame className="w-5 h-5 text-amber-400 fill-amber-400 animate-bounce" />
            <div>
              <p className="font-bold">{userProfile.gamification.xp} Total XP Earned</p>
              <p className="text-[10px] text-amber-200/80">+150 XP per completed module</p>
            </div>
          </div>
        </div>

        {/* Roadmap Selector Tabs */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 pt-2">
          {learningPaths.map(path => {
            const isActive = path.id === activePathId;
            const pathCompleted = path.modules.filter(m => m.completed).length;
            const pathPct = Math.round((pathCompleted / (path.modules.length || 1)) * 100);

            return (
              <button
                key={path.id}
                onClick={() => setActivePathId(path.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center space-x-2 border ${
                  isActive
                    ? 'bg-indigo-600 text-white border-indigo-500 shadow-md'
                    : 'bg-slate-800/80 text-slate-400 border-slate-700 hover:text-white'
                }`}
              >
                <span>{path.skillName}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    isActive ? 'bg-indigo-800 text-indigo-200' : 'bg-slate-700 text-slate-400'
                  }`}
                >
                  {pathPct}%
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Roadmap Container */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Roadmap Info & Why It Matters (1 col) */}
        <div className="space-y-4">
          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
            <div>
              <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                {currentPath.targetRole}
              </span>
              <h3 className="text-lg font-bold text-white mt-2">{currentPath.skillName} Masterclass</h3>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">{currentPath.jobDemandContext}</p>
            </div>

            {/* Why It Matters */}
            <div className="p-3.5 rounded-xl bg-indigo-950/40 border border-indigo-500/30 text-xs text-indigo-200 space-y-1">
              <span className="font-bold text-indigo-300 flex items-center space-x-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Market ROI & Impact</span>
              </span>
              <p className="text-slate-300">{currentPath.whyItMatters}</p>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 gap-3 text-center text-xs">
              <div className="p-3 rounded-xl bg-slate-800 border border-slate-700">
                <Clock className="w-4 h-4 text-cyan-400 mx-auto mb-1" />
                <p className="text-slate-400 text-[10px]">Estimated Time</p>
                <p className="font-bold text-white">{currentPath.estimatedTotalHours} Hours</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-800 border border-slate-700">
                <Award className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
                <p className="text-slate-400 text-[10px]">Total Modules</p>
                <p className="font-bold text-white">{currentPath.modules.length} Steps</p>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-400">Roadmap Completion</span>
                <span className="text-indigo-400">{currentProgressPercentage}%</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-gradient-to-r from-indigo-500 to-cyan-400 h-full rounded-full transition-all duration-500"
                  style={{ width: `${currentProgressPercentage}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Step-by-Step Module Stepper (2 cols) */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center space-x-2">
            <span>Step-by-Step Learning Curriculum</span>
            <span className="text-xs text-slate-400 font-normal">
              ({completedModulesCount} / {currentPath.modules.length} Completed)
            </span>
          </h3>

          <div className="space-y-3">
            {currentPath.modules.map((mod, idx) => {
              const isExpanded = expandedModuleId === mod.id;

              return (
                <div
                  key={mod.id}
                  className={`p-5 rounded-2xl border transition-all space-y-3 ${
                    mod.completed
                      ? 'bg-emerald-950/20 border-emerald-500/40 shadow-sm'
                      : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start space-x-3">
                      <button
                        onClick={() => handleToggleModuleComplete(mod.id, 150)}
                        aria-label={mod.completed ? 'Mark incomplete' : 'Mark complete'}
                        className={`p-1 rounded-lg transition-transform hover:scale-110 mt-0.5 ${
                          mod.completed ? 'text-emerald-400' : 'text-slate-500 hover:text-slate-300'
                        }`}
                      >
                        {mod.completed ? (
                          <CheckCircle2 className="w-5 h-5 fill-emerald-500/20" />
                        ) : (
                          <Circle className="w-5 h-5" />
                        )}
                      </button>

                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700">
                            Module {idx + 1}
                          </span>
                          <span className="text-xs text-slate-500 font-medium">{mod.durationHours} Hours</span>
                          <span className="text-[10px] font-bold text-amber-400">+150 XP</span>
                        </div>
                        <h4
                          className={`text-sm font-bold mt-1 ${
                            mod.completed ? 'text-emerald-300 line-through' : 'text-white'
                          }`}
                        >
                          {mod.title}
                        </h4>
                        <p className="text-xs text-slate-300 mt-0.5">{mod.description}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => setExpandedModuleId(isExpanded ? null : mod.id)}
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white text-xs flex items-center space-x-1 shrink-0"
                    >
                      <span className="hidden sm:inline">{isExpanded ? 'Hide' : 'Details'}</span>
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Expanded Content: Topics, Resources, Projects */}
                  {isExpanded && (
                    <div className="pt-3 border-t border-slate-800/80 space-y-3 text-xs">
                      {/* Topics */}
                      <div>
                        <p className="font-bold text-slate-300 mb-1.5">Core Topics Covered:</p>
                        <div className="flex flex-wrap gap-1.5">
                          {mod.topics.map(t => (
                            <span
                              key={t}
                              className="text-[11px] px-2.5 py-0.5 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 font-mono"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Practical Sandbox Project */}
                      {mod.practiceProject && (
                        <div className="p-3 rounded-xl bg-slate-800/70 border border-slate-700 space-y-1">
                          <p className="font-bold text-indigo-300 flex items-center space-x-1.5">
                            <Code2 className="w-4 h-4 text-indigo-400" />
                            <span>Practical Capstone Build: {mod.practiceProject.title}</span>
                          </p>
                          <p className="text-slate-300 leading-relaxed">{mod.practiceProject.description}</p>
                        </div>
                      )}

                      {/* Curated Resources */}
                      {mod.resources && (
                        <div>
                          <p className="font-bold text-slate-300 mb-1.5">Curated Learning Resources:</p>
                          <div className="space-y-1.5">
                            {mod.resources.map((r, rIdx) => (
                              <a
                                key={rIdx}
                                href={r.url}
                                target="_blank"
                                rel="noreferrer"
                                className="flex items-center justify-between p-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 transition-colors"
                              >
                                <div className="flex items-center space-x-2">
                                  {r.type === 'Video' ? (
                                    <Video className="w-3.5 h-3.5 text-rose-400" />
                                  ) : (
                                    <FileText className="w-3.5 h-3.5 text-cyan-400" />
                                  )}
                                  <span>{r.title}</span>
                                  <span className="text-[10px] text-slate-500">({r.provider})</span>
                                </div>
                                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                              </a>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
