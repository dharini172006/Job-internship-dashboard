import React, { useState, useMemo } from 'react';
import {
  Search,
  Filter,
  Briefcase,
  GraduationCap,
  Sparkles,
  MapPin,
  Building,
  DollarSign,
  Scale,
  Bookmark,
  BookmarkCheck,
  ExternalLink,
  ChevronDown,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Clock,
  Volume2,
  FileText,
  X,
  SlidersHorizontal
} from 'lucide-react';
import { JobRecord, UserProfile, WorkMode, JobType, JobApplication } from '../../types';
import { CareerAiEngine } from '../../services/aiServices';
import { VoiceAssistantService } from '../../services/voiceAssistant';
import { CANONICAL_SKILLS } from '../../data/mockDataset';

interface JobDiscoveryViewProps {
  jobs: JobRecord[];
  internships: JobRecord[];
  userProfile: UserProfile;
  applications: JobApplication[];
  onSaveJob: (job: JobRecord) => void;
  onApplyJob: (job: JobRecord) => void;
  onOptimizeResumeForJob: (job: JobRecord) => void;
  onCompareJob: (job: JobRecord) => void;
  selectedJobDetail: JobRecord | null;
  onSelectJobDetail: (job: JobRecord | null) => void;
  initialTypeFilter?: 'all' | 'job' | 'internship';
  isHighContrast: boolean;
}

export const JobDiscoveryView: React.FC<JobDiscoveryViewProps> = ({
  jobs,
  internships,
  userProfile,
  applications,
  onSaveJob,
  onApplyJob,
  onOptimizeResumeForJob,
  onCompareJob,
  selectedJobDetail,
  onSelectJobDetail,
  initialTypeFilter = 'all',
  isHighContrast
}) => {
  // Combine all postings
  const allListings = useMemo(() => [...jobs, ...internships], [jobs, internships]);

  // Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | 'job' | 'internship'>(initialTypeFilter);
  const [workModeFilter, setWorkModeFilter] = useState<string>('all');
  const [minSalaryLpa, setMinSalaryLpa] = useState<number>(0);
  const [minHappiness, setMinHappiness] = useState<number>(0);
  const [selectedSkillFilter, setSelectedSkillFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'match' | 'salary' | 'happiness' | 'recent'>('match');
  const [savedOnly, setSavedOnly] = useState(false);

  // Calculate dynamic match scores for all
  const scoredListings = useMemo(() => {
    return allListings.map(item => {
      const { matchScore, explanation } = CareerAiEngine.calculateJobMatch(item, userProfile);
      return {
        ...item,
        dynamicMatchScore: matchScore,
        matchExplanation: explanation
      };
    });
  }, [allListings, userProfile]);

  // Filter and sort listings
  const filteredListings = useMemo(() => {
    return scoredListings.filter(item => {
      // Type Filter
      if (typeFilter !== 'all' && item.type !== typeFilter) return false;

      // Saved only
      if (savedOnly && !item.isSaved) return false;

      // Work mode
      if (workModeFilter !== 'all' && item.workMode !== workModeFilter) return false;

      // Min Salary / Stipend (normalized LPA)
      if (minSalaryLpa > 0 && item.normalizedAnnualSalaryLpa < minSalaryLpa) return false;

      // Min Happiness
      if (minHappiness > 0 && item.happinessScore < minHappiness) return false;

      // Skill Filter
      if (selectedSkillFilter !== 'all') {
        const hasSkill = [...item.requiredSkills, ...item.preferredSkills].some(
          s => s.toLowerCase() === selectedSkillFilter.toLowerCase()
        );
        if (!hasSkill) return false;
      }

      // Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = item.title.toLowerCase().includes(q);
        const matchesCompany = item.company.toLowerCase().includes(q);
        const matchesLocation = item.location.toLowerCase().includes(q);
        const matchesSkill = [...item.requiredSkills, ...item.preferredSkills].some(s => s.toLowerCase().includes(q));
        if (!matchesTitle && !matchesCompany && !matchesLocation && !matchesSkill) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'match') return b.dynamicMatchScore - a.dynamicMatchScore;
      if (sortBy === 'salary') return b.normalizedAnnualSalaryLpa - a.normalizedAnnualSalaryLpa;
      if (sortBy === 'happiness') return b.happinessScore - a.happinessScore;
      return 0;
    });
  }, [scoredListings, typeFilter, savedOnly, workModeFilter, minSalaryLpa, minHappiness, selectedSkillFilter, searchQuery, sortBy]);

  const handleReadJobAloud = (job: JobRecord & { dynamicMatchScore?: number }) => {
    const text = `${job.title} at ${job.company}, located in ${job.location}. Work mode is ${job.workMode}. Salary is ${
      job.type === 'job' ? `₹${job.salaryMinLpa} to ${job.salaryMaxLpa} LPA` : `₹${job.stipendMonthlyInr} per month stipend`
    }. Your calculated compatibility match is ${job.dynamicMatchScore || job.matchScore || 85} percent. Required skills include ${job.requiredSkills.slice(0, 4).join(', ')}.`;
    VoiceAssistantService.speak(text);
  };

  return (
    <div id="job-discovery-view" className="space-y-6">
      {/* Top Search & Filter Bar */}
      <div className="p-4 sm:p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4 shadow-lg">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          {/* Main Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              id="job-search-input"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search by role title, company, skills (e.g. PyTorch, Docker), or location..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs placeholder:text-slate-500 focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Type Toggle Pills */}
          <div className="flex items-center space-x-1.5 p-1 bg-slate-800/80 rounded-xl border border-slate-700 shrink-0">
            <button
              onClick={() => setTypeFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                typeFilter === 'all'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              All ({allListings.length})
            </button>
            <button
              onClick={() => setTypeFilter('job')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                typeFilter === 'job'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Full-Time Jobs ({jobs.length})
            </button>
            <button
              onClick={() => setTypeFilter('internship')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                typeFilter === 'internship'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Internships ({internships.length})
            </button>
          </div>
        </div>

        {/* Detailed Secondary Filters */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-3 border-t border-slate-800 text-xs">
          {/* Work Mode */}
          <div>
            <label className="block text-[11px] text-slate-400 mb-1 font-medium">Work Mode</label>
            <select
              value={workModeFilter}
              onChange={e => setWorkModeFilter(e.target.value)}
              className="w-full py-1.5 px-2.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 text-xs"
            >
              <option value="all">All Modes</option>
              <option value="Remote">Remote</option>
              <option value="Hybrid">Hybrid</option>
              <option value="On-site">On-site</option>
            </select>
          </div>

          {/* Min Salary / Stipend */}
          <div>
            <label className="block text-[11px] text-slate-400 mb-1 font-medium">
              Min Compensation ({minSalaryLpa > 0 ? `₹${minSalaryLpa} LPA` : 'Any'})
            </label>
            <select
              value={minSalaryLpa}
              onChange={e => setMinSalaryLpa(Number(e.target.value))}
              className="w-full py-1.5 px-2.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 text-xs"
            >
              <option value={0}>Any Compensation</option>
              <option value={10}>&ge; ₹10 LPA / ₹30k mo</option>
              <option value={15}>&ge; ₹15 LPA / ₹50k mo</option>
              <option value={20}>&ge; ₹20 LPA / ₹75k mo</option>
              <option value={25}>&ge; ₹25 LPA / ₹1L+ mo</option>
            </select>
          </div>

          {/* Min Happiness Score */}
          <div>
            <label className="block text-[11px] text-slate-400 mb-1 font-medium">Min Happiness</label>
            <select
              value={minHappiness}
              onChange={e => setMinHappiness(Number(e.target.value))}
              className="w-full py-1.5 px-2.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 text-xs"
            >
              <option value={0}>All Ratings</option>
              <option value={8.0}>&ge; 8.0/10 (High WLB)</option>
              <option value={8.5}>&ge; 8.5/10 (Top 10%)</option>
              <option value={9.0}>&ge; 9.0/10 (Exceptional)</option>
            </select>
          </div>

          {/* Skill Filter */}
          <div>
            <label className="block text-[11px] text-slate-400 mb-1 font-medium">Required Skill</label>
            <select
              value={selectedSkillFilter}
              onChange={e => setSelectedSkillFilter(e.target.value)}
              className="w-full py-1.5 px-2.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 text-xs"
            >
              <option value="all">All Skills</option>
              {CANONICAL_SKILLS.slice(0, 20).map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          {/* Sort By */}
          <div>
            <label className="block text-[11px] text-slate-400 mb-1 font-medium">Sort Order</label>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value as any)}
              className="w-full py-1.5 px-2.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 text-xs"
            >
              <option value="match">Highest AI Match %</option>
              <option value="salary">Highest Compensation</option>
              <option value="happiness">Highest Happiness Score</option>
            </select>
          </div>

          {/* Saved Toggle */}
          <div className="flex flex-col justify-end">
            <button
              onClick={() => setSavedOnly(!savedOnly)}
              className={`w-full py-1.5 px-2.5 rounded-lg border text-xs font-semibold flex items-center justify-center space-x-1.5 transition-all ${
                savedOnly
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                  : 'bg-slate-800 text-slate-400 border-slate-700'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>Saved Only</span>
            </button>
          </div>
        </div>
      </div>

      {/* Results Header Count */}
      <div className="flex items-center justify-between text-xs text-slate-400 px-1">
        <span>
          Showing <strong className="text-white">{filteredListings.length}</strong> matching postings
        </span>
        <span className="text-[11px] text-slate-500">
          Normalized into canonical skills & uniform LPA
        </span>
      </div>

      {/* Jobs List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredListings.map(job => {
          const isSaved = job.isSaved;
          const match = job.dynamicMatchScore || 80;
          const isHighMatch = match >= 85;

          return (
            <div
              key={job.id}
              onClick={() => onSelectJobDetail(job)}
              className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-4 group shadow-md ${
                isHighContrast
                  ? 'bg-black border-yellow-400 text-yellow-300'
                  : 'bg-slate-900/80 border-slate-800 hover:border-indigo-500/50 hover:bg-slate-900'
              }`}
            >
              {/* Header: Title, Company, Match Badge */}
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      <span
                        className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-md ${
                          job.type === 'internship'
                            ? 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/20'
                            : 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/20'
                        }`}
                      >
                        {job.type === 'internship' ? 'Internship' : 'Job'} • {job.workMode}
                      </span>
                      <span className="text-[10px] text-slate-500">{job.sourcePlatform}</span>
                    </div>

                    <h3 className="text-sm font-bold text-white group-hover:text-indigo-300 transition-colors mt-1.5 truncate">
                      {job.title}
                    </h3>
                    <p className="text-xs text-slate-400 flex items-center space-x-1.5 mt-0.5">
                      <Building className="w-3 h-3 text-slate-500 shrink-0" />
                      <span className="truncate">{job.company}</span>
                      <span className="text-slate-600">•</span>
                      <MapPin className="w-3 h-3 text-slate-500 shrink-0" />
                      <span className="truncate">{job.location}</span>
                    </p>
                  </div>

                  {/* Dynamic Match Score Pill */}
                  <div className="shrink-0 text-right">
                    <span
                      className={`text-xs font-extrabold px-2.5 py-1 rounded-xl border flex items-center space-x-1 ${
                        isHighMatch
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                          : match >= 70
                          ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30'
                          : 'bg-slate-800 text-slate-400 border-slate-700'
                      }`}
                    >
                      <Sparkles className="w-3 h-3" />
                      <span>{match}%</span>
                    </span>
                  </div>
                </div>

                {/* Compensation & Happiness Metrics */}
                <div className="flex items-center justify-between pt-1 text-xs border-t border-slate-800/60">
                  <div className="font-bold text-slate-200 flex items-center space-x-1">
                    <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
                    <span>
                      {job.type === 'job'
                        ? `₹${job.salaryMinLpa}-${job.salaryMaxLpa} LPA`
                        : `₹${job.stipendMonthlyInr?.toLocaleString()}/mo`}
                    </span>
                  </div>

                  <div className="flex items-center space-x-1 text-amber-300 font-semibold">
                    <Scale className="w-3.5 h-3.5 text-amber-400" />
                    <span>{job.happinessScore}/10 Happy</span>
                  </div>
                </div>

                {/* Skills tags */}
                <div className="flex flex-wrap gap-1 pt-1">
                  {job.requiredSkills.slice(0, 3).map(skill => (
                    <span
                      key={skill}
                      className="text-[10px] px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700"
                    >
                      {skill}
                    </span>
                  ))}
                  {job.requiredSkills.length > 3 && (
                    <span className="text-[10px] px-1 text-slate-500">
                      +{job.requiredSkills.length - 3}
                    </span>
                  )}
                </div>
              </div>

              {/* Bottom Card Footer Actions */}
              <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                <button
                  onClick={e => {
                    e.stopPropagation();
                    handleReadJobAloud(job);
                  }}
                  title="Listen to Job Description (Screen Reader Audio)"
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={e => {
                      e.stopPropagation();
                      onSaveJob(job);
                    }}
                    className={`p-1.5 rounded-lg border transition-all ${
                      isSaved
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                        : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
                    }`}
                  >
                    {isSaved ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                  </button>

                  <span className="text-indigo-400 font-semibold group-hover:translate-x-0.5 transition-transform flex items-center space-x-1">
                    <span>Inspect</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Deep Job Inspection Drawer / Modal */}
      {selectedJobDetail && (
        <div
          id="job-detail-drawer"
          className="fixed inset-0 z-50 flex items-center justify-end bg-slate-950/70 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-2xl h-full bg-slate-900 border-l border-slate-700 p-6 overflow-y-auto space-y-6 shadow-2xl flex flex-col justify-between">
            <div className="space-y-6">
              {/* Header */}
              <div className="flex items-start justify-between pb-4 border-b border-slate-800">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      {selectedJobDetail.type === 'job' ? 'Full-Time Job' : 'Internship'} • {selectedJobDetail.workMode}
                    </span>
                    <span className="text-xs text-slate-400">Via {selectedJobDetail.sourcePlatform}</span>
                  </div>
                  <h2 className="text-xl font-extrabold text-white mt-2">{selectedJobDetail.title}</h2>
                  <p className="text-sm text-slate-300 flex items-center space-x-2 mt-1">
                    <Building className="w-4 h-4 text-indigo-400" />
                    <span className="font-semibold">{selectedJobDetail.company}</span>
                    <span className="text-slate-600">•</span>
                    <MapPin className="w-4 h-4 text-slate-400" />
                    <span>{selectedJobDetail.location}</span>
                  </p>
                </div>

                <button
                  onClick={() => onSelectJobDetail(null)}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Quick Metrics Strip */}
              <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-800/60 border border-slate-700/80 text-center">
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Compensation</p>
                  <p className="text-base font-extrabold text-white mt-0.5">
                    {selectedJobDetail.type === 'job'
                      ? `₹${selectedJobDetail.salaryMinLpa}-${selectedJobDetail.salaryMaxLpa} LPA`
                      : `₹${selectedJobDetail.stipendMonthlyInr?.toLocaleString()}/mo`}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">AI Match Score</p>
                  <p className="text-base font-extrabold text-emerald-400 mt-0.5">
                    {selectedJobDetail.dynamicMatchScore || 85}%
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Happiness Index</p>
                  <p className="text-base font-extrabold text-amber-300 mt-0.5">
                    {selectedJobDetail.happinessScore}/10
                  </p>
                </div>
              </div>

              {/* "Why It Matches" Multi-Dimensional AI Breakdown */}
              <div className="p-5 rounded-2xl bg-indigo-950/40 border border-indigo-500/30 space-y-3">
                <h3 className="text-sm font-bold text-indigo-300 flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-indigo-400" />
                  <span>AI Match Intelligence & Fit Analysis</span>
                </h3>

                {/* Matching Skills */}
                <div>
                  <p className="text-xs font-semibold text-emerald-400 flex items-center space-x-1 mb-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Your Matching Proficiencies ({selectedJobDetail.matchExplanation?.matchingSkills.length || 0})</span>
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedJobDetail.matchExplanation?.matchingSkills.map(s => (
                      <span key={s} className="text-xs px-2.5 py-0.5 rounded-lg bg-emerald-950/60 text-emerald-300 border border-emerald-500/30 font-medium">
                        ✓ {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Missing Skills */}
                {selectedJobDetail.matchExplanation?.missingSkills && selectedJobDetail.matchExplanation.missingSkills.length > 0 && (
                  <div className="pt-2">
                    <p className="text-xs font-semibold text-amber-400 flex items-center space-x-1 mb-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>Missing Skills to Learn</span>
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedJobDetail.matchExplanation.missingSkills.map(s => (
                        <span key={s} className="text-xs px-2.5 py-0.5 rounded-lg bg-amber-950/60 text-amber-300 border border-amber-500/30 font-medium">
                          + {s}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Happiness Multi-Factor Breakdown */}
              <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700/80 space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Career Satisfaction & Well-Being Breakdown
                </h3>
                <div className="space-y-2 text-xs">
                  <div>
                    <div className="flex justify-between mb-0.5">
                      <span className="text-slate-300">Work-Life Balance & Tempo</span>
                      <span className="font-bold text-white">{selectedJobDetail.happinessBreakdown.workLifeBalance}/10</span>
                    </div>
                    <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-emerald-500 h-full" style={{ width: `${selectedJobDetail.happinessBreakdown.workLifeBalance * 10}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-0.5">
                      <span className="text-slate-300">Engineering Growth & Mentorship</span>
                      <span className="font-bold text-white">{selectedJobDetail.happinessBreakdown.growthPotential}/10</span>
                    </div>
                    <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-cyan-500 h-full" style={{ width: `${selectedJobDetail.happinessBreakdown.growthPotential * 10}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-0.5">
                      <span className="text-slate-300">Compensation Fairness & Equity</span>
                      <span className="font-bold text-white">{selectedJobDetail.happinessBreakdown.compensationFairness}/10</span>
                    </div>
                    <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-amber-500 h-full" style={{ width: `${selectedJobDetail.happinessBreakdown.compensationFairness * 10}%` }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Job Description & Responsibilities */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-white">About the Role</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{selectedJobDetail.description}</p>

                <h3 className="text-sm font-bold text-white pt-2">Key Responsibilities</h3>
                <ul className="space-y-1 text-xs text-slate-300">
                  {selectedJobDetail.responsibilities.map((r, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <span className="text-indigo-400 font-bold">•</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Action Bar */}
            <div className="pt-4 border-t border-slate-800 flex flex-wrap gap-2 justify-between">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => onOptimizeResumeForJob(selectedJobDetail)}
                  className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-indigo-300 border border-slate-700 text-xs font-semibold flex items-center space-x-1.5"
                >
                  <FileText className="w-4 h-4" />
                  <span>Optimize Resume (AI)</span>
                </button>

                <button
                  onClick={() => onCompareJob(selectedJobDetail)}
                  className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs font-semibold flex items-center space-x-1.5"
                >
                  <Scale className="w-4 h-4" />
                  <span>Compare</span>
                </button>
              </div>

              <button
                onClick={() => onApplyJob(selectedJobDetail)}
                className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center space-x-2 shadow-lg shadow-indigo-600/30"
              >
                <span>Add to Application Tracker</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
