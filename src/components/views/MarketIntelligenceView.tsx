import React, { useState } from 'react';
import {
  BarChart3,
  TrendingUp,
  Sparkles,
  Building,
  MapPin,
  DollarSign,
  Briefcase,
  GraduationCap,
  Calendar,
  Filter,
  Layers,
  ArrowUpRight,
  PieChart as PieIcon,
  ShieldCheck,
  Zap,
  Globe
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import { MARKET_TRENDS_SAMPLE } from '../../data/mockDataset';

interface MarketIntelligenceViewProps {
  isHighContrast: boolean;
}

const COLORS = ['#6366f1', '#06b6d4', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6', '#3b82f6'];

// Chart 1: Jobs vs Internships Over Time
const JOBS_VS_INTERNSHIPS_TIMELINE = [
  { month: 'Sep 2025', jobs: 2800, internships: 720 },
  { month: 'Oct 2025', jobs: 3150, internships: 890 },
  { month: 'Nov 2025', jobs: 3400, internships: 1050 },
  { month: 'Dec 2025', jobs: 3750, internships: 980 },
  { month: 'Jan 2026', jobs: 4200, internships: 1180 },
  { month: 'Feb 2026', jobs: 4820, internships: 1240 }
];

// Chart 2: Salary Distribution Bands
const SALARY_DISTRIBUTION = [
  { band: '< ₹6 LPA', count: 420, percentage: 8.7 },
  { band: '₹6 - 10 LPA', count: 1120, percentage: 23.2 },
  { band: '₹10 - 16 LPA', count: 1850, percentage: 38.4 },
  { band: '₹16 - 24 LPA', count: 980, percentage: 20.3 },
  { band: '₹24 - 35 LPA', count: 340, percentage: 7.1 },
  { band: '> ₹35 LPA', count: 110, percentage: 2.3 }
];

// Chart 3: Top Hiring Companies
const TOP_HIRING_COMPANIES = [
  { company: 'Swiggy', openings: 240, avgSalary: 18.5, growth: '+28%' },
  { company: 'Razorpay', openings: 210, avgSalary: 20.2, growth: '+34%' },
  { company: 'Google', openings: 185, avgSalary: 32.0, growth: '+15%' },
  { company: 'Zepto', openings: 170, avgSalary: 19.0, growth: '+52%' },
  { company: 'Microsoft', openings: 165, avgSalary: 28.5, growth: '+18%' },
  { company: 'CRED', openings: 140, avgSalary: 24.0, growth: '+22%' },
  { company: 'Atlassian', openings: 125, avgSalary: 26.5, growth: '+19%' }
];

// Chart 4: Remote vs Hybrid vs On-site
const WORK_MODE_BREAKDOWN = [
  { name: 'Remote', value: 38, count: 1830 },
  { name: 'Hybrid', value: 44, count: 2120 },
  { name: 'On-site', value: 18, count: 870 }
];

// Chart 5: 5-Year Salary Growth Trends by Discipline
const FIVE_YEAR_SALARY_TREND = [
  { year: '2022', aiEngineer: 11.2, fullstack: 9.5, devops: 8.8, dataAnalyst: 6.8 },
  { year: '2023', aiEngineer: 13.0, fullstack: 10.8, devops: 10.2, dataAnalyst: 7.6 },
  { year: '2024', aiEngineer: 15.5, fullstack: 12.0, devops: 11.8, dataAnalyst: 8.5 },
  { year: '2025', aiEngineer: 18.2, fullstack: 13.4, devops: 13.5, dataAnalyst: 9.6 },
  { year: '2026 (Now)', aiEngineer: 21.5, fullstack: 14.8, devops: 15.2, dataAnalyst: 10.8 },
  { year: '2027 (Proj)', aiEngineer: 25.0, fullstack: 16.5, devops: 17.0, dataAnalyst: 12.0 }
];

// Chart 6: Skill Demand Trends Over Past 6 Months
const SKILL_DEMAND_TIMELINE = [
  { month: 'Sep', python: 72, pytorch: 45, docker: 48, react: 58, sql: 70 },
  { month: 'Oct', python: 74, pytorch: 50, docker: 51, react: 59, sql: 72 },
  { month: 'Nov', python: 77, pytorch: 56, docker: 53, react: 60, sql: 73 },
  { month: 'Dec', python: 79, pytorch: 61, docker: 54, react: 60, sql: 74 },
  { month: 'Jan', python: 81, pytorch: 65, docker: 56, react: 61, sql: 75 },
  { month: 'Feb', python: 84, pytorch: 70, docker: 58, react: 62, sql: 76 }
];

// Salary by Experience Tier
const SALARY_BY_EXPERIENCE = [
  { expTier: 'Freshers (0-1 yrs)', min: 4.5, avg: 8.5, max: 18.0, topStipend: '₹85,000/mo' },
  { expTier: 'Junior (1-3 yrs)', min: 8.0, avg: 14.2, max: 26.0, topStipend: '-' },
  { expTier: 'Mid-Level (3-5 yrs)', min: 14.0, avg: 22.8, max: 38.0, topStipend: '-' },
  { expTier: 'Senior (5-8+ yrs)', min: 24.0, avg: 36.5, max: 65.0, topStipend: '-' }
];

// Salary by Role Benchmark
const SALARY_BY_ROLE_BENCHMARK = [
  { role: 'AI / ML Engineer', entry: '₹8 - 18 LPA', mid: '₹18 - 32 LPA', senior: '₹32 - 60 LPA', demandIndex: 96 },
  { role: 'Full Stack Software Engineer', entry: '₹6 - 15 LPA', mid: '₹15 - 28 LPA', senior: '₹28 - 48 LPA', demandIndex: 92 },
  { role: 'DevOps / Cloud Platform Engineer', entry: '₹7 - 16 LPA', mid: '₹16 - 30 LPA', senior: '₹30 - 52 LPA', demandIndex: 88 },
  { role: 'Backend Engineer (Go/Java/Python)', entry: '₹6 - 16 LPA', mid: '₹16 - 28 LPA', senior: '₹28 - 50 LPA', demandIndex: 90 },
  { role: 'Frontend Engineer (React/Next)', entry: '₹5 - 13 LPA', mid: '₹13 - 24 LPA', senior: '₹24 - 42 LPA', demandIndex: 85 },
  { role: 'Data Analyst / BI Specialist', entry: '₹4.5 - 11 LPA', mid: '₹11 - 20 LPA', senior: '₹20 - 35 LPA', demandIndex: 80 }
];

export const MarketIntelligenceView: React.FC<MarketIntelligenceViewProps> = ({
  isHighContrast
}) => {
  const [selectedRoleFilter, setSelectedRoleFilter] = useState('All');
  const [selectedLocationFilter, setSelectedLocationFilter] = useState('All');
  const [activeTab, setActiveTab] = useState<'market' | 'salary_intelligence' | 'skills_intelligence'>('market');

  const cityData = MARKET_TRENDS_SAMPLE.hiringLocations.map(h => ({
    name: h.city,
    count: h.jobCount,
    avg: h.averageLpa
  }));

  return (
    <div id="market-intelligence-view" className="space-y-8">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4 shadow-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Macro Talent Econometrics
              </span>
              <span className="text-xs text-slate-400">Quarterly Industry Index • 6,060 Active Postings</span>
            </div>
            <h2 className="text-xl font-extrabold text-white mt-1 flex items-center space-x-2">
              <BarChart3 className="w-5 h-5 text-emerald-400" />
              <span>Real-Time Job Market & Salary Intelligence</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5 max-w-2xl">
              Live macro trends aggregated across top tech hubs, hiring unicorns, compensation movements, and high-velocity engineering skills.
            </p>
          </div>

          {/* Sub-Navigation Tabs */}
          <div className="flex items-center p-1 rounded-xl bg-slate-800 border border-slate-700">
            <button
              onClick={() => setActiveTab('market')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                activeTab === 'market'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Market Analytics (10 Charts)
            </button>
            <button
              onClick={() => setActiveTab('salary_intelligence')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                activeTab === 'salary_intelligence'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Salary Intelligence
            </button>
            <button
              onClick={() => setActiveTab('skills_intelligence')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                activeTab === 'skills_intelligence'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Skills Demand
            </button>
          </div>
        </div>

        {/* Top 9 KPI Metrics Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-9 gap-3 pt-2">
          <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/80">
            <p className="text-[10px] text-slate-400 font-semibold uppercase">Active Jobs</p>
            <p className="text-base font-extrabold text-white mt-0.5">4,820</p>
            <span className="text-[10px] text-emerald-400 font-bold">+18% YoY</span>
          </div>

          <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/80">
            <p className="text-[10px] text-slate-400 font-semibold uppercase">Internships</p>
            <p className="text-base font-extrabold text-white mt-0.5">1,240</p>
            <span className="text-[10px] text-cyan-400 font-bold">+24% YoY</span>
          </div>

          <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/80">
            <p className="text-[10px] text-slate-400 font-semibold uppercase">Avg Job Salary</p>
            <p className="text-base font-extrabold text-emerald-400 mt-0.5">₹14.8 LPA</p>
            <span className="text-[10px] text-slate-400">Freshers to Mid</span>
          </div>

          <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/80">
            <p className="text-[10px] text-slate-400 font-semibold uppercase">Avg Stipend</p>
            <p className="text-base font-extrabold text-cyan-400 mt-0.5">₹52,000/mo</p>
            <span className="text-[10px] text-slate-400">Tech Roles</span>
          </div>

          <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/80">
            <p className="text-[10px] text-slate-400 font-semibold uppercase">Peak Fresher CTC</p>
            <p className="text-base font-extrabold text-purple-400 mt-0.5">₹45.0 LPA</p>
            <span className="text-[10px] text-slate-400">Google / HFT</span>
          </div>

          <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/80">
            <p className="text-[10px] text-slate-400 font-semibold uppercase">Top Demanded Role</p>
            <p className="text-xs font-extrabold text-white mt-0.5 truncate">AI & ML Engineer</p>
            <span className="text-[10px] text-emerald-400 font-bold">+42% Demand</span>
          </div>

          <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/80">
            <p className="text-[10px] text-slate-400 font-semibold uppercase">Top Skill</p>
            <p className="text-xs font-extrabold text-white mt-0.5 truncate">Python (84%)</p>
            <span className="text-[10px] text-indigo-400">4,048 Postings</span>
          </div>

          <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/80">
            <p className="text-[10px] text-slate-400 font-semibold uppercase">Top Hub</p>
            <p className="text-xs font-extrabold text-white mt-0.5 truncate">Bengaluru (42%)</p>
            <span className="text-[10px] text-slate-400">₹16.5L LPA Avg</span>
          </div>

          <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/80">
            <p className="text-[10px] text-slate-400 font-semibold uppercase">Remote Ratio</p>
            <p className="text-base font-extrabold text-white mt-0.5">38%</p>
            <span className="text-[10px] text-emerald-400 font-bold">1,830 Remote</span>
          </div>
        </div>
      </div>

      {activeTab === 'market' && (
        <div className="space-y-6">
          {/* Charts Row 1: Jobs vs Internships Timeline & Salary Distribution */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Chart 1: Jobs vs Internships Timeline */}
            <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-white flex items-center space-x-2">
                  <TrendingUp className="w-4 h-4 text-indigo-400" />
                  <span>1. Verified Postings Growth: Jobs vs. Internships (Last 6 Months)</span>
                </h3>
                <span className="text-[10px] text-slate-400 font-semibold">Active Pipeline</span>
              </div>
              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={JOBS_VS_INTERNSHIPS_TIMELINE}>
                    <defs>
                      <linearGradient id="jobsGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="internshipsGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="month" stroke="#64748b" fontSize={10} />
                    <YAxis stroke="#64748b" fontSize={10} />
                    <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '11px' }} />
                    <Area type="monotone" dataKey="jobs" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#jobsGradient)" name="Full-Time Jobs" />
                    <Area type="monotone" dataKey="internships" stroke="#06b6d4" strokeWidth={2} fillOpacity={1} fill="url(#internshipsGradient)" name="Internships" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 2: Salary Distribution Bands */}
            <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-white flex items-center space-x-2">
                  <DollarSign className="w-4 h-4 text-emerald-400" />
                  <span>2. Market Salary Distribution (Histogram Bands in LPA)</span>
                </h3>
                <span className="text-[10px] text-emerald-400 font-bold">Median: ₹13.5 LPA</span>
              </div>
              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={SALARY_DISTRIBUTION}>
                    <XAxis dataKey="band" stroke="#64748b" fontSize={10} />
                    <YAxis stroke="#64748b" fontSize={10} />
                    <Tooltip
                      content={({ payload }) => {
                        if (payload && payload.length) {
                          const d = payload[0].payload;
                          return (
                            <div className="p-2.5 bg-slate-900 border border-slate-700 rounded-xl text-xs space-y-1">
                              <p className="font-bold text-white">{d.band}</p>
                              <p className="text-emerald-400">{d.count} Openings ({d.percentage}%)</p>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Bar dataKey="count" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Charts Row 2: Top Roles & Top Hiring Companies */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Chart 3: Top Roles Bar Chart */}
            <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-white flex items-center space-x-2">
                  <Briefcase className="w-4 h-4 text-cyan-400" />
                  <span>3. Top Hiring Engineering Roles (Verified Postings Count)</span>
                </h3>
              </div>
              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={MARKET_TRENDS_SAMPLE.fastestGrowingRoles} layout="vertical" margin={{ left: 10 }}>
                    <XAxis type="number" stroke="#64748b" fontSize={10} />
                    <YAxis dataKey="role" type="category" stroke="#94a3b8" fontSize={10} width={130} />
                    <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '11px' }} />
                    <Bar dataKey="openingsCount" fill="#06b6d4" radius={[0, 4, 4, 0]} name="Openings" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 4: Top Hiring Companies Table & Metrics */}
            <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-white flex items-center space-x-2">
                  <Building className="w-4 h-4 text-purple-400" />
                  <span>4. Top Hiring Unicorns & Tech Employers</span>
                </h3>
                <span className="text-[10px] text-purple-300 font-semibold">Tier 1 & Product</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 font-bold uppercase text-[10px]">
                      <th className="pb-2">Company</th>
                      <th className="pb-2">Openings</th>
                      <th className="pb-2">Avg CTC</th>
                      <th className="pb-2">Hiring Velocity</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 text-slate-300">
                    {TOP_HIRING_COMPANIES.map((comp, idx) => (
                      <tr key={idx} className="hover:bg-slate-800/40">
                        <td className="py-2.5 font-bold text-white flex items-center space-x-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                          <span>{comp.company}</span>
                        </td>
                        <td className="py-2.5 text-cyan-300 font-semibold">{comp.openings}</td>
                        <td className="py-2.5 text-emerald-400 font-bold">₹{comp.avgSalary} LPA</td>
                        <td className="py-2.5 text-emerald-300 font-semibold">{comp.growth}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Charts Row 3: Hub Locations, Work Modes, & 5-Year Salary Trends */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Chart 5: Top Hiring Locations */}
            <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
              <h3 className="text-xs font-bold text-white flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-indigo-400" />
                <span>5. Hiring by Tech Hub</span>
              </h3>
              <div className="h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={cityData} dataKey="count" nameKey="name" cx="50%" cy="50%" outerRadius={60}>
                      {cityData.map((_, i) => (
                        <Cell key={`c-${i}`} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '11px' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-1 text-[11px] pt-1 border-t border-slate-800">
                {cityData.slice(0, 4).map((c, i) => (
                  <div key={c.name} className="flex items-center justify-between">
                    <span className="text-slate-300 flex items-center space-x-1.5">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                      <span>{c.name}</span>
                    </span>
                    <span className="font-bold text-white">{c.count} (₹{c.avg}L avg)</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Chart 6: Work Mode Breakdown (Remote / Hybrid / Onsite) */}
            <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
              <h3 className="text-xs font-bold text-white flex items-center space-x-2">
                <Globe className="w-4 h-4 text-emerald-400" />
                <span>6. Work Mode Dynamics</span>
              </h3>
              <div className="h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={WORK_MODE_BREAKDOWN} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={35} outerRadius={60}>
                      <Cell fill="#10b981" />
                      <Cell fill="#6366f1" />
                      <Cell fill="#f59e0b" />
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '11px' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-1 text-[11px] pt-1 border-t border-slate-800">
                <div className="flex justify-between"><span className="text-slate-300">🏢 Hybrid</span><span className="font-bold text-white">44% (2,120)</span></div>
                <div className="flex justify-between"><span className="text-slate-300">🌐 Remote</span><span className="font-bold text-white">38% (1,830)</span></div>
                <div className="flex justify-between"><span className="text-slate-300">📍 On-site</span><span className="font-bold text-white">18% (870)</span></div>
              </div>
            </div>

            {/* Chart 7: Skill Demand Velocity */}
            <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
              <h3 className="text-xs font-bold text-white flex items-center space-x-2">
                <Zap className="w-4 h-4 text-yellow-400" />
                <span>7. Skill Demand Trends Over Time</span>
              </h3>
              <div className="h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={SKILL_DEMAND_TIMELINE}>
                    <XAxis dataKey="month" stroke="#64748b" fontSize={9} />
                    <YAxis unit="%" stroke="#64748b" fontSize={9} />
                    <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '10px' }} />
                    <Line type="monotone" dataKey="python" stroke="#f59e0b" strokeWidth={2} dot={false} name="Python" />
                    <Line type="monotone" dataKey="pytorch" stroke="#06b6d4" strokeWidth={2} dot={false} name="PyTorch" />
                    <Line type="monotone" dataKey="docker" stroke="#6366f1" strokeWidth={2} dot={false} name="Docker" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="flex items-center justify-around text-[10px] pt-1 border-t border-slate-800">
                <span className="text-amber-400 font-bold">Python (84%)</span>
                <span className="text-cyan-400 font-bold">PyTorch (70%)</span>
                <span className="text-indigo-400 font-bold">Docker (58%)</span>
              </div>
            </div>
          </div>

          {/* Chart 8 & 9: 5-Year Compensation Progression & Skill YoY Growth */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Chart 8: 5-Year Salary Growth by Role */}
            <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-white flex items-center space-x-2">
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                  <span>8. 5-Year Average Tech Compensation Trends (₹ LPA)</span>
                </h3>
                <span className="text-[10px] text-emerald-400 font-semibold">+92% AI Premium</span>
              </div>
              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={FIVE_YEAR_SALARY_TREND}>
                    <XAxis dataKey="year" stroke="#64748b" fontSize={10} />
                    <YAxis unit="L" stroke="#64748b" fontSize={10} />
                    <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '11px' }} />
                    <Line type="monotone" dataKey="aiEngineer" stroke="#10b981" strokeWidth={2.5} name="AI/ML Engineer" />
                    <Line type="monotone" dataKey="devops" stroke="#6366f1" strokeWidth={2} name="DevOps/Cloud" />
                    <Line type="monotone" dataKey="fullstack" stroke="#06b6d4" strokeWidth={2} name="Full Stack" />
                    <Line type="monotone" dataKey="dataAnalyst" stroke="#f59e0b" strokeWidth={2} name="Data Analyst" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 9: YoY Fast Growing Skills */}
            <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-white flex items-center space-x-2">
                  <Zap className="w-4 h-4 text-amber-400" />
                  <span>9. High-Velocity Technical Skills (YoY Growth %)</span>
                </h3>
              </div>
              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={MARKET_TRENDS_SAMPLE.mostDemandedSkills} layout="vertical" margin={{ left: 10 }}>
                    <XAxis type="number" unit="%" stroke="#64748b" fontSize={10} />
                    <YAxis dataKey="skill" type="category" stroke="#94a3b8" fontSize={10} width={130} />
                    <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '11px' }} />
                    <Bar dataKey="growthYoy" fill="#f59e0b" radius={[0, 4, 4, 0]} name="YoY Growth %" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'salary_intelligence' && (
        <div className="space-y-6">
          {/* Salary Intelligence Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Role Compensation Matrix */}
            <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                  <DollarSign className="w-4 h-4 text-emerald-400" />
                  <span>Compensation Spectrum by Role & Seniority Tier</span>
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 font-bold uppercase text-[10px]">
                      <th className="pb-2">Role</th>
                      <th className="pb-2">Entry Level (0-2y)</th>
                      <th className="pb-2">Mid-Level (3-5y)</th>
                      <th className="pb-2">Senior (6y+)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 text-slate-300">
                    {SALARY_BY_ROLE_BENCHMARK.map((b, i) => (
                      <tr key={i} className="hover:bg-slate-800/40">
                        <td className="py-3 font-bold text-white">{b.role}</td>
                        <td className="py-3 text-emerald-300 font-semibold">{b.entry}</td>
                        <td className="py-3 text-cyan-300 font-semibold">{b.mid}</td>
                        <td className="py-3 text-purple-300 font-bold">{b.senior}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Salary by Experience Curve */}
            <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
              <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                <TrendingUp className="w-4 h-4 text-indigo-400" />
                <span>Experience Curve & Top Internship Stipends</span>
              </h3>
              <div className="space-y-3">
                {SALARY_BY_EXPERIENCE.map((exp, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-800/70 border border-slate-700/80 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-white">{exp.expTier}</p>
                      <p className="text-[11px] text-slate-400">
                        Range: ₹{exp.min}L - ₹{exp.max}L LPA {exp.topStipend !== '-' ? `• Top Stipend: ${exp.topStipend}` : ''}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-extrabold text-emerald-400">₹{exp.avg} LPA</span>
                      <span className="text-[10px] text-slate-400 block">Avg Market Rate</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'skills_intelligence' && (
        <div className="space-y-6">
          {/* Skills Intelligence Matrix */}
          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center space-x-2">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>Skills Demand Matrix & Canonical Frequency in Verified Listings</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                { name: 'Python', pct: 84, growth: '+28% YoY', avgLpa: 16.5, category: 'AI & Backend' },
                { name: 'SQL & PostgreSQL', pct: 76, growth: '+15% YoY', avgLpa: 14.0, category: 'Data & DB' },
                { name: 'PyTorch / LLMs', pct: 70, growth: '+54% YoY', avgLpa: 21.0, category: 'AI & DeepTech' },
                { name: 'React / Next.js', pct: 64, growth: '+18% YoY', avgLpa: 14.5, category: 'Frontend' },
                { name: 'Docker & Kubernetes', pct: 58, growth: '+36% YoY', avgLpa: 17.2, category: 'DevOps' },
                { name: 'FastAPI / Node.js', pct: 52, growth: '+24% YoY', avgLpa: 15.0, category: 'Microservices' },
                { name: 'AWS & GCP Cloud', pct: 49, growth: '+22% YoY', avgLpa: 18.0, category: 'Cloud Infra' },
                { name: 'Vector DBs (Qdrant/Milvus)', pct: 42, growth: '+78% YoY', avgLpa: 22.5, category: 'AI Infra' },
                { name: 'Distributed Systems & Kafka', pct: 38, growth: '+31% YoY', avgLpa: 24.0, category: 'System Architecture' }
              ].map((s, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">{s.name}</span>
                    <span className="text-[10px] font-semibold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-md">
                      {s.growth}
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-700 overflow-hidden">
                    <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${s.pct}%` }} />
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-slate-400">
                    <span>{s.category}</span>
                    <span className="text-emerald-400 font-bold">₹{s.avgLpa} LPA Avg</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
