import React from 'react';
import {
  Sparkles,
  Briefcase,
  GraduationCap,
  TrendingUp,
  Target,
  Scale,
  Award,
  Zap,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Building,
  MapPin,
  Flame,
  Mic
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ScatterChart,
  Scatter,
  ZAxis,
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { UserProfile, JobRecord, JobApplication } from '../../types';
import { CareerAiEngine } from '../../services/aiServices';

interface DashboardViewProps {
  userProfile: UserProfile;
  jobs: JobRecord[];
  internships: JobRecord[];
  applications: JobApplication[];
  onNavigateTab: (tab: string) => void;
  onSelectJob: (job: JobRecord) => void;
  onOpenVoice: () => void;
  isHighContrast: boolean;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  userProfile,
  jobs,
  internships,
  applications,
  onNavigateTab,
  onSelectJob,
  onOpenVoice,
  isHighContrast
}) => {
  // Compute top job matches dynamically
  const scoredJobs = jobs.map(j => {
    const { matchScore, explanation } = CareerAiEngine.calculateJobMatch(j, userProfile);
    return { ...j, dynamicMatchScore: matchScore, matchExplanation: explanation };
  }).sort((a, b) => b.dynamicMatchScore - a.dynamicMatchScore);

  const topJobs = scoredJobs.slice(0, 3);
  const highMatchJobsCount = scoredJobs.filter(j => j.dynamicMatchScore >= 75).length;

  // Dynamic Salary Valuation
  const primaryRole = userProfile.preferences?.preferredRoles?.[0] || 'Software Engineer';
  const primaryLocation = userProfile.preferences?.preferredLocations?.[0] || 'Bangalore';
  const dynamicSalary = CareerAiEngine.predictSalary(userProfile, primaryRole, primaryLocation, 1);

  // Dynamic Average Happiness from top matches
  const topMatchesForHappiness = scoredJobs.slice(0, 10);
  const avgHappiness = topMatchesForHappiness.length > 0
    ? (topMatchesForHappiness.reduce((acc, j) => acc + j.happinessScore, 0) / topMatchesForHappiness.length).toFixed(1)
    : '8.4';

  // Dynamic Prioritized Learning Hours
  const missingSkillsCount = Math.max(1, 8 - (userProfile.technicalSkills?.length || 0));
  const dynamicLearningHours = missingSkillsCount * 3 + 2;

  // Chart 1: Salary vs Happiness Scatter data
  const scatterData = scoredJobs.slice(0, 35).map(j => ({
    name: j.company,
    role: j.title,
    salary: j.normalizedAnnualSalaryLpa,
    happiness: j.happinessScore,
    match: j.dynamicMatchScore,
    workMode: j.workMode
  }));

  // Chart 2: Dynamic Skill Demand Distribution vs User Profile
  const keyMarketSkills = ['Python', 'TypeScript', 'React', 'Docker', 'FastAPI', 'PostgreSQL', 'PyTorch', 'AWS'];
  const skillBarData = keyMarketSkills.map((skillName, idx) => {
    const match = userProfile.technicalSkills?.find(s =>
      s.name.toLowerCase().includes(skillName.toLowerCase()) ||
      skillName.toLowerCase().includes(s.name.toLowerCase())
    );
    return {
      skill: skillName,
      demand: 92 - (idx * 2),
      userScore: match ? match.proficiency : 20
    };
  });

  // Chart 3: Work Mode Distribution
  const workModeData = [
    { name: 'Remote', value: jobs.filter(j => j.workMode === 'Remote').length, color: '#6366f1' },
    { name: 'Hybrid', value: jobs.filter(j => j.workMode === 'Hybrid').length, color: '#06b6d4' },
    { name: 'On-site', value: jobs.filter(j => j.workMode === 'On-site').length, color: '#f59e0b' }
  ];

  return (
    <div id="dashboard-view" className="space-y-6">
      {/* Top Welcome Banner with AI Readiness Summary */}
      <div
        id="dashboard-hero-banner"
        className={`p-6 sm:p-8 rounded-2xl border relative overflow-hidden transition-all shadow-xl ${
          isHighContrast
            ? 'bg-black border-yellow-400 text-yellow-300'
            : 'bg-gradient-to-r from-slate-900 via-indigo-950/70 to-slate-900 border-indigo-500/30 text-white'
        }`}
      >
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center space-x-2">
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                Career Operating System • Personalized Active Profile
              </span>
              <span className="text-xs text-slate-400">{userProfile.headline || 'Verified Profile'}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Welcome back, {userProfile.name}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              We evaluated <span className="text-white font-bold">{jobs.length + internships.length} continuous opportunities</span>. You have{' '}
              <span className="text-emerald-400 font-bold">{highMatchJobsCount} high-compatibility matches (&gt;75%)</span> and{' '}
              <span className="text-cyan-400 font-bold">{dynamicLearningHours} hours of prioritized learning</span> to maximize your target role offer rate.
            </p>
          </div>

          {/* Quick CTA Actions */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
            <button
              id="dash-voice-assistant-cta"
              onClick={onOpenVoice}
              className="px-4 py-2.5 rounded-xl bg-indigo-600/30 hover:bg-indigo-600/40 text-indigo-200 border border-indigo-500/40 text-xs font-semibold flex items-center space-x-2 transition-all shadow-sm"
            >
              <Mic className="w-4 h-4 text-indigo-400 animate-pulse" />
              <span>Voice Dashboard</span>
            </button>

            <button
              id="dash-explore-jobs-cta"
              onClick={() => onNavigateTab('jobs')}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center space-x-2 transition-all shadow-lg shadow-indigo-600/30"
            >
              <span>Explore Matched Jobs</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div id="dashboard-kpi-grid" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1: Career Readiness */}
        <div
          onClick={() => onNavigateTab('skillgap')}
          className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-indigo-500/40 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-medium">Career Readiness</span>
            <Target className="w-4 h-4 text-indigo-400 group-hover:scale-110 transition-transform" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl sm:text-3xl font-extrabold text-white">{userProfile.careerReadinessScore}%</span>
            <span className="text-[11px] font-semibold text-emerald-400">ATS Verified</span>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
            <div
              className="bg-indigo-500 h-full rounded-full"
              style={{ width: `${userProfile.careerReadinessScore}%` }}
            />
          </div>
        </div>

        {/* KPI 2: Predicted Avg Compensation */}
        <div
          onClick={() => onNavigateTab('salary-happiness')}
          className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/40 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-medium">Predicted Market Value</span>
            <TrendingUp className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl sm:text-3xl font-extrabold text-white">₹{dynamicSalary.predictedSalaryLpa} LPA</span>
            <span className="text-[11px] font-semibold text-emerald-400">{dynamicSalary.confidenceScore}% Conf.</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-2">Range: ₹{dynamicSalary.rangeMinLpa}L — ₹{dynamicSalary.rangeMaxLpa}L</p>
        </div>

        {/* KPI 3: High-Match Opportunities */}
        <div
          onClick={() => onNavigateTab('jobs')}
          className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-medium">High Match Postings</span>
            <Briefcase className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl sm:text-3xl font-extrabold text-white">{highMatchJobsCount}</span>
            <span className="text-[11px] font-semibold text-cyan-400">&gt;75% match</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-2">{jobs.length} total monitored</p>
        </div>

        {/* KPI 4: Career Satisfaction Avg */}
        <div
          onClick={() => onNavigateTab('salary-happiness')}
          className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/40 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-medium">Avg Happiness Index</span>
            <Scale className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl sm:text-3xl font-extrabold text-white">{avgHappiness} / 10</span>
            <span className="text-[11px] font-semibold text-amber-400">High Satisfaction</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-2">Predicted longevity & culture fit</p>
        </div>
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart 1: Salary vs Job Satisfaction Scatter Analysis (2 cols) */}
        <div className="lg:col-span-2 p-5 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-white flex items-center space-x-2">
                <Scale className="w-4 h-4 text-indigo-400" />
                <span>Salary vs. Career Satisfaction Matrix</span>
              </h2>
              <p className="text-xs text-slate-400">
                Evaluating compensation (LPA) against multi-factor happiness (Work-Life, Culture & Commute)
              </p>
            </div>
            <button
              onClick={() => onNavigateTab('salary-happiness')}
              className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center space-x-1"
            >
              <span>Full Analyzer</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 10, right: 20, bottom: 20, left: 0 }}>
                <XAxis
                  type="number"
                  dataKey="salary"
                  name="Salary"
                  unit="LPA"
                  stroke="#64748b"
                  fontSize={11}
                  label={{ value: 'Annual Compensation (LPA)', position: 'insideBottom', offset: -10, fill: '#64748b', fontSize: 10 }}
                />
                <YAxis
                  type="number"
                  dataKey="happiness"
                  name="Happiness"
                  unit="/10"
                  domain={[6, 10]}
                  stroke="#64748b"
                  fontSize={11}
                  label={{ value: 'Happiness Index', angle: -90, position: 'insideLeft', fill: '#64748b', fontSize: 10 }}
                />
                <ZAxis type="number" dataKey="match" range={[40, 160]} name="Match %" />
                <Tooltip
                  cursor={{ strokeDasharray: '3 3' }}
                  content={({ payload }) => {
                    if (payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="p-3 bg-slate-900 border border-slate-700 rounded-xl shadow-xl text-xs space-y-1">
                          <p className="font-bold text-white">{data.role}</p>
                          <p className="text-indigo-400 font-semibold">{data.name}</p>
                          <div className="pt-1 text-slate-300 space-y-0.5">
                            <p>Compensation: ₹{data.salary} LPA</p>
                            <p>Happiness Score: {data.happiness} / 10</p>
                            <p>AI Match: {data.match}%</p>
                            <p>Mode: {data.workMode}</p>
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Scatter name="Jobs" data={scatterData} fill="#6366f1">
                  {scatterData.map((entry, index) => {
                    const color = entry.happiness >= 8.5 ? '#10b981' : entry.happiness >= 7.5 ? '#6366f1' : '#f59e0b';
                    return <Cell key={`cell-${index}`} fill={color} />;
                  })}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-center space-x-6 text-[11px] text-slate-400 pt-2 border-t border-slate-800">
            <span className="flex items-center space-x-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
              <span>High Satisfaction (&ge;8.5)</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-500"></span>
              <span>Balanced (7.5 - 8.4)</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
              <span>Demanding / High Sprint Pace</span>
            </span>
          </div>
        </div>

        {/* Chart 2: Skill Demand vs Candidate Proficiency */}
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h2 className="text-sm font-bold text-white flex items-center space-x-2">
                <Target className="w-4 h-4 text-cyan-400" />
                <span>Market Demand vs Skill Score</span>
              </h2>
              <p className="text-xs text-slate-400">Target Role: AI / Full Stack</p>
            </div>
            <button
              onClick={() => onNavigateTab('skillgap')}
              className="text-xs font-semibold text-cyan-400 hover:text-cyan-300"
            >
              Analyze
            </button>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={skillBarData} layout="vertical" margin={{ top: 5, right: 10, bottom: 5, left: 10 }}>
                <XAxis type="number" domain={[0, 100]} stroke="#64748b" fontSize={10} />
                <YAxis dataKey="skill" type="category" stroke="#94a3b8" fontSize={10} width={90} />
                <Tooltip
                  content={({ payload }) => {
                    if (payload && payload.length) {
                      const d = payload[0].payload;
                      return (
                        <div className="p-2.5 bg-slate-900 border border-slate-700 rounded-xl text-xs space-y-1">
                          <p className="font-bold text-white">{d.skill}</p>
                          <p className="text-cyan-400">Market Demand: {d.demand}%</p>
                          <p className="text-indigo-300">Your Current Level: {d.userScore}%</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="demand" fill="#0ea5e9" name="Market Demand" radius={[0, 4, 4, 0]} />
                <Bar dataKey="userScore" fill="#6366f1" name="Your Level" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-center space-x-4 text-[11px] text-slate-400 pt-2 border-t border-slate-800">
            <span className="flex items-center space-x-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-500"></span>
              <span>Market Demand</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-500"></span>
              <span>Your Proficiency</span>
            </span>
          </div>
        </div>
      </div>

      {/* Critical Skill Gap Action Callout */}
      <div
        id="dash-skill-gap-alert"
        className="p-4 sm:p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      >
        <div className="flex items-start space-x-3.5">
          <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-amber-200">
              High Impact Skill Gap: Docker & Vector Databases
            </h3>
            <p className="text-xs text-slate-300 mt-0.5">
              Acquiring containerization and RAG knowledge will qualify you for 18 additional high-paying AI & Full Stack roles (+₹4.5L Avg LPA).
            </p>
          </div>
        </div>

        <button
          onClick={() => onNavigateTab('learning')}
          className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold flex items-center space-x-1.5 shrink-0 shadow-md transition-all"
        >
          <span>Start Docker Learning Path</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Top Recommended Opportunities Spotlight */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-white flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <span>Top AI Matched Opportunities For You</span>
            </h2>
            <p className="text-xs text-slate-400">
              Ranked with multi-dimensional match calculations against your skills & preferences
            </p>
          </div>
          <button
            onClick={() => onNavigateTab('jobs')}
            className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center space-x-1"
          >
            <span>View All ({jobs.length})</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {topJobs.map(job => (
            <div
              key={job.id}
              onClick={() => onSelectJob(job)}
              className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-indigo-500/50 hover:bg-slate-900 transition-all cursor-pointer flex flex-col justify-between space-y-4 group shadow-md"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                      {job.workMode}
                    </span>
                    <h4 className="text-sm font-bold text-white group-hover:text-indigo-300 transition-colors mt-1.5">
                      {job.title}
                    </h4>
                    <p className="text-xs text-slate-400 font-medium flex items-center space-x-1">
                      <Building className="w-3 h-3 text-slate-500" />
                      <span>{job.company}</span>
                      <span className="text-slate-600">•</span>
                      <span>{job.location}</span>
                    </p>
                  </div>

                  {/* Match Badge */}
                  <div className="text-right">
                    <span className="text-xs font-extrabold px-2.5 py-1 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      {job.dynamicMatchScore}% Match
                    </span>
                  </div>
                </div>

                {/* Salary & Happiness pills */}
                <div className="flex items-center space-x-2 pt-1 text-xs">
                  <span className="font-semibold text-slate-200">
                    ₹{job.salaryMinLpa}-{job.salaryMaxLpa} LPA
                  </span>
                  <span className="text-slate-600">•</span>
                  <span className="text-amber-400 flex items-center space-x-1 font-semibold">
                    <Scale className="w-3 h-3" />
                    <span>{job.happinessScore}/10 Happy</span>
                  </span>
                </div>

                {/* Key matching skills */}
                <div className="flex flex-wrap gap-1 pt-1">
                  {job.requiredSkills.slice(0, 3).map(s => (
                    <span
                      key={s}
                      className="text-[10px] px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700"
                    >
                      {s}
                    </span>
                  ))}
                  {job.requiredSkills.length > 3 && (
                    <span className="text-[10px] px-1.5 py-0.5 text-slate-500">
                      +{job.requiredSkills.length - 3}
                    </span>
                  )}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-indigo-400 font-semibold">
                <span>Inspect Match & Insights</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
