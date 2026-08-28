import React, { useState, useMemo } from 'react';
import {
  Scale,
  Sparkles,
  TrendingUp,
  DollarSign,
  Building,
  MapPin,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Sliders,
  ShieldAlert,
  Loader2,
  HeartHandshake,
  Star,
  Award,
  Zap,
  Info
} from 'lucide-react';
import {
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  Tooltip,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ReferenceLine
} from 'recharts';
import { JobRecord, UserProfile, SalaryPredictionResult } from '../../types';
import { CareerAiEngine, callServerGeminiApi } from '../../services/aiServices';
import confetti from 'canvas-confetti';

interface SalaryHappinessViewProps {
  userProfile: UserProfile;
  jobs: JobRecord[];
  initialJobToCompare?: JobRecord | null;
  isHighContrast: boolean;
}

export const SalaryHappinessView: React.FC<SalaryHappinessViewProps> = ({
  userProfile,
  jobs,
  initialJobToCompare,
  isHighContrast
}) => {
  // 1. Salary Predictor State
  const [targetRole, setTargetRole] = useState<string>('AI & Machine Learning Engineer');
  const [selectedLocation, setSelectedLocation] = useState<string>('Bangalore');
  const [experienceYears, setExperienceYears] = useState<number>(0);

  const salaryPrediction: SalaryPredictionResult = useMemo(() => {
    return CareerAiEngine.predictSalary(userProfile, targetRole, selectedLocation, experienceYears);
  }, [userProfile, targetRole, selectedLocation, experienceYears]);

  // 2. Job Comparison State (Supports comparing Job A, Job B, and Job C)
  const [jobAId, setJobAId] = useState<string>(initialJobToCompare?.id || jobs[0]?.id || '');
  const [jobBId, setJobBId] = useState<string>(jobs[1]?.id || '');
  const [jobCId, setJobCId] = useState<string>(jobs[2]?.id || '');
  const [isComparingAi, setIsComparingAi] = useState(false);
  const [aiComparisonResult, setAiComparisonResult] = useState<any>(null);

  const jobA = jobs.find(j => j.id === jobAId) || jobs[0];
  const jobB = jobs.find(j => j.id === jobBId) || jobs[1];
  const jobC = jobs.find(j => j.id === jobCId) || jobs[2];

  // Scatter plot data with quadrant categorizations
  const scatterPlotData = useMemo(() => {
    return jobs.map(j => {
      const sal = j.normalizedAnnualSalaryLpa || 15;
      const hap = j.happinessScore || 7.5;
      let quadrant = 'Golden Zone';
      if (sal >= 15 && hap >= 7.5) quadrant = 'Golden Zone (High Pay + High Satisfaction)';
      else if (sal >= 15 && hap < 7.5) quadrant = 'Burnout Risk (High Pay + Lower Work-Life Balance)';
      else if (sal < 15 && hap >= 7.5) quadrant = 'Passion / Lifestyle (High Culture + Modest Pay)';
      else quadrant = 'Transition Zone (Entry Level / Growth Role)';

      return {
        id: j.id,
        name: j.title,
        company: j.company,
        salaryLpa: sal,
        happinessScore: hap,
        workMode: j.workMode,
        quadrant,
        matchScore: j.matchScore || 85
      };
    });
  }, [jobs]);

  // Find the overall highest satisfaction / balanced job for the user
  const bestChoiceJob = useMemo(() => {
    return [...jobs].sort((a, b) => {
      const scoreA = (a.happinessScore * 0.5) + ((a.matchScore || 80) * 0.05);
      const scoreB = (b.happinessScore * 0.5) + ((b.matchScore || 80) * 0.05);
      return scoreB - scoreA;
    })[0];
  }, [jobs]);

  const happinessRadarData = [
    {
      factor: 'Work-Life Balance',
      JobA: jobA ? jobA.happinessBreakdown.workLifeBalance * 10 : 80,
      JobB: jobB ? jobB.happinessBreakdown.workLifeBalance * 10 : 75,
      JobC: jobC ? jobC.happinessBreakdown.workLifeBalance * 10 : 85
    },
    {
      factor: 'Growth Potential',
      JobA: jobA ? jobA.happinessBreakdown.growthPotential * 10 : 85,
      JobB: jobB ? jobB.happinessBreakdown.growthPotential * 10 : 90,
      JobC: jobC ? jobC.happinessBreakdown.growthPotential * 10 : 80
    },
    {
      factor: 'Compensation Fairness',
      JobA: jobA ? jobA.happinessBreakdown.compensationFairness * 10 : 78,
      JobB: jobB ? jobB.happinessBreakdown.compensationFairness * 10 : 82,
      JobC: jobC ? jobC.happinessBreakdown.compensationFairness * 10 : 75
    },
    {
      factor: 'Culture & Team',
      JobA: jobA ? jobA.happinessBreakdown.cultureAndStability * 10 : 88,
      JobB: jobB ? jobB.happinessBreakdown.cultureAndStability * 10 : 70,
      JobC: jobC ? jobC.happinessBreakdown.cultureAndStability * 10 : 92
    },
    {
      factor: 'Flexibility / Remote',
      JobA: jobA ? jobA.happinessBreakdown.flexibilityAndCommute * 10 : 80,
      JobB: jobB ? jobB.happinessBreakdown.flexibilityAndCommute * 10 : 95,
      JobC: jobC ? jobC.happinessBreakdown.flexibilityAndCommute * 10 : 85
    }
  ];

  const handleRunAiDecisionComparison = async () => {
    if (!jobA || !jobB) return;
    setIsComparingAi(true);
    try {
      const res = await callServerGeminiApi('compare-decisions', {
        jobA: {
          title: jobA.title,
          company: jobA.company,
          salaryMinLpa: jobA.salaryMinLpa,
          salaryMaxLpa: jobA.salaryMaxLpa,
          normalizedAnnualSalaryLpa: jobA.normalizedAnnualSalaryLpa,
          workMode: jobA.workMode,
          happinessScore: jobA.happinessScore,
          happinessBreakdown: jobA.happinessBreakdown
        },
        jobB: {
          title: jobB.title,
          company: jobB.company,
          salaryMinLpa: jobB.salaryMinLpa,
          salaryMaxLpa: jobB.salaryMaxLpa,
          normalizedAnnualSalaryLpa: jobB.normalizedAnnualSalaryLpa,
          workMode: jobB.workMode,
          happinessScore: jobB.happinessScore,
          happinessBreakdown: jobB.happinessBreakdown
        },
        userPreferences: userProfile.preferences
      });

      if (res.success && res.data) {
        setAiComparisonResult(res.data);
        confetti({
          particleCount: 70,
          spread: 50,
          origin: { y: 0.65 }
        });
      }
    } catch (err) {
      console.warn('Compare decision fallback:', err);
    } finally {
      setIsComparingAi(false);
    }
  };

  return (
    <div id="salary-happiness-view" className="space-y-8">
      {/* Top Banner */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4 shadow-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Transparent Decision Science
              </span>
              <span className="text-xs text-slate-400">Salary vs. Well-being Trade-off Analysis</span>
            </div>
            <h2 className="text-xl font-extrabold text-white mt-1 flex items-center space-x-2">
              <Scale className="w-5 h-5 text-emerald-400" />
              <span>Salary vs. Career Happiness & Decision Matrix</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5 max-w-2xl">
              Evaluate opportunities beyond just gross compensation. Discover roles in the "Golden Zone" that balance high earnings with sustainable work-life culture.
            </p>
          </div>
        </div>

        {/* Highlight Banner: Best Overall Choice */}
        {bestChoiceJob && (
          <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-950/60 via-slate-900 to-indigo-950/60 border border-emerald-500/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-lg">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center shrink-0">
                <Star className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                  Top Recommended Career Balance Choice
                </span>
                <h4 className="text-sm font-extrabold text-white">
                  {bestChoiceJob.title} @ {bestChoiceJob.company}
                </h4>
                <p className="text-xs text-slate-300 mt-0.5">
                  ₹{bestChoiceJob.salaryMinLpa} - ₹{bestChoiceJob.salaryMaxLpa} LPA • Predicted Satisfaction: {bestChoiceJob.happinessScore}/10 ({bestChoiceJob.workMode})
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2 shrink-0">
              <span className="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold">
                Golden Quadrant Fit
              </span>
            </div>
          </div>
        )}
      </div>

      {/* SECTION 1: 4-Quadrant Scatter Plot (Salary vs. Predicted Job Satisfaction) */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4 shadow-xl">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center space-x-2">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              <span>4-Quadrant Opportunity Matrix: Salary (LPA) vs. Predicted Happiness (1-10)</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Click or hover any opportunity bubble to inspect compensation, culture ratings, and work mode.
            </p>
          </div>
          <div className="flex items-center space-x-2 text-[10px] text-slate-400">
            <span className="flex items-center space-x-1"><span className="w-2 h-2 rounded-full bg-emerald-400" /><span>Golden Zone</span></span>
            <span className="flex items-center space-x-1"><span className="w-2 h-2 rounded-full bg-amber-400" /><span>Burnout Risk</span></span>
            <span className="flex items-center space-x-1"><span className="w-2 h-2 rounded-full bg-cyan-400" /><span>Passion/Lifestyle</span></span>
          </div>
        </div>

        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 20, right: 30, bottom: 20, left: 10 }}>
              <XAxis
                type="number"
                dataKey="salaryLpa"
                name="Salary"
                unit=" LPA"
                stroke="#64748b"
                fontSize={10}
                domain={[4, 30]}
              />
              <YAxis
                type="number"
                dataKey="happinessScore"
                name="Happiness"
                stroke="#64748b"
                fontSize={10}
                domain={[5, 10]}
              />
              <ZAxis range={[100, 260]} />
              <ReferenceLine x={15} stroke="#334155" strokeDasharray="3 3" label={{ value: 'Market Median LPA', fill: '#64748b', fontSize: 10 }} />
              <ReferenceLine y={7.5} stroke="#334155" strokeDasharray="3 3" label={{ value: 'Target Satisfaction', fill: '#64748b', fontSize: 10 }} />
              <Tooltip
                content={({ payload }) => {
                  if (payload && payload.length) {
                    const d = payload[0].payload;
                    return (
                      <div className="p-3 bg-slate-900 border border-slate-700 rounded-xl text-xs space-y-1.5 shadow-xl">
                        <p className="font-bold text-white text-sm">{d.name}</p>
                        <p className="text-slate-300 font-semibold">{d.company} • {d.workMode}</p>
                        <div className="flex items-center justify-between text-[11px] pt-1 border-t border-slate-800">
                          <span className="text-emerald-400 font-bold">₹{d.salaryLpa} LPA</span>
                          <span className="text-cyan-400 font-bold">Happiness: {d.happinessScore}/10</span>
                        </div>
                        <p className="text-[10px] text-amber-300">{d.quadrant}</p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Scatter name="Opportunities" data={scatterPlotData} fill="#10b981" />
            </ScatterChart>
          </ResponsiveContainer>
        </div>

        {/* 4 Quadrant Explanations */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
          <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/30">
            <h5 className="text-xs font-bold text-emerald-300">🌟 Golden Zone</h5>
            <p className="text-[11px] text-slate-300 mt-1">High compensation (₹15L+) + High satisfaction (7.5+). Optimal long-term target.</p>
          </div>
          <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-500/30">
            <h5 className="text-xs font-bold text-amber-300">⚠️ Burnout / Demanding</h5>
            <p className="text-[11px] text-slate-300 mt-1">High compensation (₹15L+) but rigorous hours or high on-call pressure.</p>
          </div>
          <div className="p-3 rounded-xl bg-cyan-950/30 border border-cyan-500/30">
            <h5 className="text-xs font-bold text-cyan-300">🌿 Passion & Flexibility</h5>
            <p className="text-[11px] text-slate-300 mt-1">High happiness & remote autonomy with moderate starting compensation.</p>
          </div>
          <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/80">
            <h5 className="text-xs font-bold text-slate-300">🚀 Stepping Stone</h5>
            <p className="text-[11px] text-slate-300 mt-1">Entry-level foundation roles offering valuable brand recognition and skills.</p>
          </div>
        </div>
      </div>

      {/* SECTION 2: Multi-Job Side-by-Side Comparison Matrix & AI Decision Verdict */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-6 shadow-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-extrabold text-white flex items-center space-x-2">
              <Scale className="w-5 h-5 text-indigo-400" />
              <span>Multi-Job Tradeoff Matrix & AI Decision Advisor</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Select any 2 or 3 opportunities to generate an instant dimensional comparison and AI strategic recommendation.
            </p>
          </div>

          <button
            onClick={handleRunAiDecisionComparison}
            disabled={isComparingAi || !jobA || !jobB}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center space-x-2 shadow-md transition-all disabled:opacity-50"
          >
            {isComparingAi ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-white" />
                <span>Synthesizing Decision...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-yellow-300" />
                <span>Generate AI Decision Verdict</span>
              </>
            )}
          </button>
        </div>

        {/* Opportunity Selectors */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700">
            <label className="block text-[11px] font-bold text-indigo-300 mb-1">Option A (Primary)</label>
            <select
              value={jobAId}
              onChange={e => setJobAId(e.target.value)}
              className="w-full py-2 px-3 rounded-lg bg-slate-900 border border-slate-700 text-white text-xs font-semibold"
            >
              {jobs.map(j => (
                <option key={j.id} value={j.id}>
                  {j.title} @ {j.company} (₹{j.salaryMinLpa}-{j.salaryMaxLpa}L)
                </option>
              ))}
            </select>
          </div>

          <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700">
            <label className="block text-[11px] font-bold text-cyan-300 mb-1">Option B (Alternative)</label>
            <select
              value={jobBId}
              onChange={e => setJobBId(e.target.value)}
              className="w-full py-2 px-3 rounded-lg bg-slate-900 border border-slate-700 text-white text-xs font-semibold"
            >
              {jobs.map(j => (
                <option key={j.id} value={j.id}>
                  {j.title} @ {j.company} (₹{j.salaryMinLpa}-{j.salaryMaxLpa}L)
                </option>
              ))}
            </select>
          </div>

          <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700">
            <label className="block text-[11px] font-bold text-purple-300 mb-1">Option C (Benchmarking)</label>
            <select
              value={jobCId}
              onChange={e => setJobCId(e.target.value)}
              className="w-full py-2 px-3 rounded-lg bg-slate-900 border border-slate-700 text-white text-xs font-semibold"
            >
              {jobs.map(j => (
                <option key={j.id} value={j.id}>
                  {j.title} @ {j.company} (₹{j.salaryMinLpa}-{j.salaryMaxLpa}L)
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Side by Side Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {[
            { label: 'Option A', job: jobA, color: 'border-indigo-500/50 bg-indigo-950/20' },
            { label: 'Option B', job: jobB, color: 'border-cyan-500/50 bg-cyan-950/20' },
            { label: 'Option C', job: jobC, color: 'border-purple-500/50 bg-purple-950/20' }
          ].map((item, idx) => (
            <div key={idx} className={`p-4 rounded-2xl border ${item.color} space-y-3`}>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-slate-800 text-white">
                  {item.label}
                </span>
                <span className="text-xs font-bold text-emerald-400">
                  {item.job?.happinessScore || 7.5}/10 Satisfaction
                </span>
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">{item.job?.title}</h4>
                <p className="text-xs text-slate-300">{item.job?.company} • {item.job?.location}</p>
              </div>

              <div className="space-y-2 text-xs pt-2 border-t border-slate-800/80">
                <div className="flex justify-between">
                  <span className="text-slate-400">Compensation:</span>
                  <span className="font-bold text-white">₹{item.job?.salaryMinLpa} - {item.job?.salaryMaxLpa} LPA</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Work Mode:</span>
                  <span className="font-semibold text-cyan-300">{item.job?.workMode}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Work-Life Balance:</span>
                  <span className="font-bold text-emerald-400">
                    {item.job?.happinessBreakdown.workLifeBalance * 10}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Growth Potential:</span>
                  <span className="font-bold text-purple-400">
                    {item.job?.happinessBreakdown.growthPotential * 10}%
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* AI Comparison Verdict Card */}
        {aiComparisonResult && (
          <div className="p-5 rounded-2xl bg-indigo-950/40 border border-indigo-500/40 space-y-3">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-yellow-400" />
              <h4 className="text-sm font-extrabold text-white">
                AI Strategic Recommendation: {aiComparisonResult.recommendedOption}
              </h4>
            </div>
            <p className="text-xs text-indigo-200 font-semibold">
              "{aiComparisonResult.verdictHeadline}"
            </p>
            <p className="text-xs text-slate-300 leading-relaxed">
              {aiComparisonResult.detailedSynthesis}
            </p>
            {aiComparisonResult.actionableAdvice && (
              <div className="p-3 rounded-xl bg-slate-900/80 border border-indigo-500/30 text-xs text-emerald-300">
                💡 <strong>Actionable Strategy:</strong> {aiComparisonResult.actionableAdvice}
              </div>
            )}
          </div>
        )}
      </div>

      {/* SECTION 3: Interactive Compensation Predictor */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-6 shadow-xl">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center space-x-2">
              <DollarSign className="w-4 h-4 text-emerald-400" />
              <span>Interactive User Compensation Simulator</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Simulate your predicted market value based on role seniority, target location, and verified technical proficiencies.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-[11px] font-semibold text-slate-400 mb-1">Target Engineering Role</label>
            <select
              value={targetRole}
              onChange={e => setTargetRole(e.target.value)}
              className="w-full py-2 px-3 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs font-semibold"
            >
              <option value="AI & Machine Learning Engineer">AI & Machine Learning Engineer</option>
              <option value="Full Stack Software Engineer">Full Stack Software Engineer</option>
              <option value="DevOps & Cloud Engineer">DevOps & Cloud Engineer</option>
              <option value="Data Analyst / BI Specialist">Data Analyst / BI Specialist</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-400 mb-1">Target Work Location</label>
            <select
              value={selectedLocation}
              onChange={e => setSelectedLocation(e.target.value)}
              className="w-full py-2 px-3 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs font-semibold"
            >
              <option value="Bangalore">Bangalore (Tech Hub Premium)</option>
              <option value="Hyderabad">Hyderabad</option>
              <option value="Pune">Pune</option>
              <option value="Gurgaon">Gurgaon / Delhi NCR</option>
              <option value="Remote">Remote (National Average)</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-400 mb-1">Experience: {experienceYears} Years</label>
            <input
              type="range"
              min="0"
              max="6"
              step="1"
              value={experienceYears}
              onChange={e => setExperienceYears(parseInt(e.target.value))}
              className="w-full accent-emerald-500 mt-2"
            />
          </div>
        </div>

        {/* Prediction Results Banner */}
        <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-xs text-slate-400">Predicted Market Valuation for {userProfile.name}:</p>
            <h4 className="text-2xl font-extrabold text-emerald-400 mt-0.5">
              ₹{salaryPrediction.predictedSalaryLpa} LPA
            </h4>
            <p className="text-[11px] text-slate-300">
              Confidence Range: ₹{salaryPrediction.rangeMinLpa}L - ₹{salaryPrediction.rangeMaxLpa} LPA (Confidence: {salaryPrediction.confidenceScore}%)
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {salaryPrediction.factors.slice(0, 3).map((factor, idx) => (
              <span key={idx} className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-semibold">
                {factor.name}: {factor.impactPercentage > 0 ? `+${factor.impactPercentage}%` : `${factor.impactPercentage}%`}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
