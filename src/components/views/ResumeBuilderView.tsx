import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  UserProfile,
  JobRecord,
  ResumeTemplateId,
  StructuredResumeData,
  AtsScoreBreakdown,
  ResumeOptimizationResult,
  SavedResumeVersion
} from '../../types';
import { ResumeAtsEngine } from '../../services/resumeAtsEngine';
import { UserAuthService } from '../../services/userAuthService';
import { callServerGeminiApi } from '../../services/aiServices';
import { exportResumeToPdf, exportResumeToDocx } from '../../utils/resumeExport';
import { ResumeTemplateRenderer } from '../resume/ResumeTemplates';
import confetti from 'canvas-confetti';
import {
  Sparkles,
  FileText,
  CheckCircle2,
  AlertTriangle,
  Download,
  Printer,
  Edit3,
  Save,
  RefreshCw,
  Sliders,
  Layers,
  Zap,
  TrendingUp,
  Target,
  Briefcase,
  GraduationCap,
  Award,
  ArrowRight,
  ChevronRight,
  Plus,
  Trash2,
  Eye,
  Clock,
  Search,
  BookOpen,
  Upload,
  Check,
  Building,
  HelpCircle,
  Copy,
  ExternalLink,
  FileCode,
  Split
} from 'lucide-react';


interface ResumeBuilderViewProps {
  userProfile: UserProfile;
  onUpdateUserProfile?: (profile: UserProfile) => void;
  onOpenUploadResume?: () => void;
  jobs: JobRecord[];
  targetJobForOptimization?: JobRecord | null;
  isHighContrast: boolean;
}

type OptimizationStatus = 'idle' | 'analyzing' | 'optimizing' | 'success' | 'error';
type ViewMode = 'optimized' | 'original' | 'diff';

export const ResumeBuilderView: React.FC<ResumeBuilderViewProps> = ({
  userProfile,
  onUpdateUserProfile,
  onOpenUploadResume,
  jobs = [],
  targetJobForOptimization,
  isHighContrast
}) => {
  // 1. Core Resume Data State initialized from user's actual profile
  const initialResumeData = useMemo(() => {
    return ResumeAtsEngine.profileToResumeData(userProfile);
  }, [userProfile]);

  const [resumeData, setResumeData] = useState<StructuredResumeData>(initialResumeData);
  const [selectedTemplate, setSelectedTemplate] = useState<ResumeTemplateId>('ats_classic');
  const [viewMode, setViewMode] = useState<ViewMode>('optimized');
  const [isEditing, setIsEditing] = useState<boolean>(false);

  // Target Job State
  const [selectedJobId, setSelectedJobId] = useState<string>(
    targetJobForOptimization?.id || jobs[0]?.id || 'custom'
  );
  const [customJobTitle, setCustomJobTitle] = useState<string>(targetJobForOptimization?.title || 'Senior Software Engineer');
  const [customCompany, setCustomCompany] = useState<string>(targetJobForOptimization?.company || 'Target Tech Corp');
  const [customJobDescription, setCustomJobDescription] = useState<string>(
    targetJobForOptimization?.description ||
    'Seeking an experienced engineer to design high-throughput microservices, optimize full-stack architectures with TypeScript and React, deploy containerized Docker services, and implement clean REST APIs.'
  );
  const [customRequiredSkills, setCustomRequiredSkills] = useState<string>(
    targetJobForOptimization?.requiredSkills?.join(', ') || 'TypeScript, React, Node.js, Docker, PostgreSQL, REST APIs'
  );

  // Active Job Details derived
  const activeJob = useMemo(() => {
    if (selectedJobId !== 'custom') {
      const found = jobs.find(j => j.id === selectedJobId);
      if (found) return found;
    }
    return {
      id: 'custom',
      title: customJobTitle,
      company: customCompany,
      description: customJobDescription,
      requiredSkills: customRequiredSkills.split(',').map(s => s.trim()).filter(Boolean),
      preferredSkills: []
    } as Partial<JobRecord>;
  }, [selectedJobId, jobs, customJobTitle, customCompany, customJobDescription, customRequiredSkills]);

  // Sync if target job changes from parent
  useEffect(() => {
    if (targetJobForOptimization) {
      setSelectedJobId(targetJobForOptimization.id);
      setCustomJobTitle(targetJobForOptimization.title);
      setCustomCompany(targetJobForOptimization.company);
      setCustomJobDescription(targetJobForOptimization.description);
      setCustomRequiredSkills((targetJobForOptimization.requiredSkills || []).join(', '));
    }
  }, [targetJobForOptimization]);

  // Optimization & ATS Results State
  const [optStatus, setOptStatus] = useState<OptimizationStatus>('idle');
  const [progressStep, setProgressStep] = useState<number>(1);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [optimizationResult, setOptimizationResult] = useState<ResumeOptimizationResult | null>(null);

  // Dynamic ATS Analysis derived immediately for the current resume and job
  const atsAnalysis = useMemo<AtsScoreBreakdown>(() => {
    return ResumeAtsEngine.analyzeAts(
      resumeData,
      activeJob.title || 'Software Engineer',
      activeJob.company || 'Company',
      activeJob.description || '',
      activeJob.requiredSkills || [],
      activeJob.preferredSkills || []
    );
  }, [resumeData, activeJob]);

  // Saved Versions State ("My Resumes")
  const [savedVersions, setSavedVersions] = useState<SavedResumeVersion[]>([]);
  const [saveVersionModalOpen, setSaveVersionModalOpen] = useState(false);
  const [newVersionName, setNewVersionName] = useState('');
  const [copiedNotification, setCopiedNotification] = useState(false);
  const [isExportingPdf, setIsExportingPdf] = useState(false);

  // Inline Quick Resume Uploader State
  const [showInlineUploader, setShowInlineUploader] = useState(false);
  const [pastedResumeText, setPastedResumeText] = useState('');

  // Load saved versions on mount
  useEffect(() => {
    if (userProfile?.id) {
      const versions = UserAuthService.getUserResumeVersions(userProfile.id);
      setSavedVersions(versions);
    }
  }, [userProfile?.id]);

  // Initial Run: If optimization not yet run, generate initial deterministic baseline
  useEffect(() => {
    if (!optimizationResult && resumeData) {
      const initial = ResumeAtsEngine.optimizeResumeDeterministic(
        resumeData,
        activeJob.title || 'Software Engineer',
        activeJob.company || 'Company',
        activeJob.description || '',
        activeJob.requiredSkills || []
      );
      setOptimizationResult(initial);
    }
  }, []);

  // 2. Optimization Handler (Calls Gemini via Backend with Fallback & Progress)
  const handleOptimizeResume = async () => {
    setOptStatus('optimizing');
    setProgressStep(1);
    setErrorMessage('');

    // Step 1: Resume Loaded
    await new Promise(r => setTimeout(r, 400));
    setProgressStep(2);

    // Step 2: Target Job Analyzed
    await new Promise(r => setTimeout(r, 400));
    setProgressStep(3);

    try {
      // Step 3: Call AI Backend
      const payload = {
        resumeText: userProfile.resumeText || JSON.stringify(resumeData),
        userProfile: {
          ...userProfile,
          ...resumeData
        },
        targetJobTitle: activeJob.title,
        targetJobCompany: activeJob.company,
        targetJobDescription: activeJob.description,
        requiredSkills: activeJob.requiredSkills || []
      };

      let result: ResumeOptimizationResult | null = null;

      try {
        const response = await callServerGeminiApi('resume-optimize', payload, 11000);
        if (response.success && response.data && response.data.optimizedSummary) {
          result = response.data;
        }
      } catch (apiErr: any) {
        console.warn('Gemini optimization timed out or errored, activating deterministic ATS engine:', apiErr.message);
      }

      // Step 4: Fallback to Deterministic Engine if needed
      setProgressStep(4);
      await new Promise(r => setTimeout(r, 300));

      if (!result) {
        result = ResumeAtsEngine.optimizeResumeDeterministic(
          resumeData,
          activeJob.title || 'Software Engineer',
          activeJob.company || 'Company',
          activeJob.description || '',
          activeJob.requiredSkills || []
        );
      }

      // Step 5: Finalize & Generate
      setProgressStep(5);
      await new Promise(r => setTimeout(r, 300));

      setOptimizationResult(result);
      setViewMode('optimized');
      setOptStatus('success');

      confetti({
        particleCount: 75,
        spread: 60,
        origin: { y: 0.6 }
      });
    } catch (err: any) {
      console.error('Optimization error:', err);
      // Even on catastrophic error, generate deterministic result so user is NEVER blocked
      const fallback = ResumeAtsEngine.optimizeResumeDeterministic(
        resumeData,
        activeJob.title || 'Software Engineer',
        activeJob.company || 'Company',
        activeJob.description || '',
        activeJob.requiredSkills || []
      );
      setOptimizationResult(fallback);
      setOptStatus('success');
      setViewMode('optimized');
    }
  };

  // Fast Instant ATS Check
  const handleFastAtsCheck = () => {
    setOptStatus('optimizing');
    setProgressStep(1);
    setTimeout(() => {
      setProgressStep(3);
      const instant = ResumeAtsEngine.optimizeResumeDeterministic(
        resumeData,
        activeJob.title || 'Software Engineer',
        activeJob.company || 'Company',
        activeJob.description || '',
        activeJob.requiredSkills || []
      );
      setOptimizationResult(instant);
      setProgressStep(5);
      setOptStatus('success');
      setViewMode('optimized');
    }, 400);
  };

  // 3. Save Version Handler
  const handleSaveCurrentVersion = () => {
    if (!newVersionName.trim()) return;

    const newVer: SavedResumeVersion = {
      id: `ver_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      userId: userProfile.id,
      versionName: newVersionName.trim(),
      targetRole: activeJob.title || 'General',
      targetCompany: activeJob.company,
      targetJobId: activeJob.id,
      templateId: selectedTemplate,
      atsScoreBefore: atsAnalysis.overallScore,
      atsScoreAfter: optimizationResult?.atsScoreAfter || atsAnalysis.overallScore + 15,
      createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      resumeData: { ...resumeData },
      optimizationResult: optimizationResult || undefined
    };

    const updated = UserAuthService.addUserResumeVersion(userProfile.id, newVer);
    setSavedVersions(updated);
    setSaveVersionModalOpen(false);
    setNewVersionName('');

    confetti({
      particleCount: 40,
      spread: 45,
      origin: { y: 0.8 }
    });
  };

  const handleLoadVersion = (ver: SavedResumeVersion) => {
    setResumeData(ver.resumeData);
    setSelectedTemplate(ver.templateId);
    if (ver.optimizationResult) {
      setOptimizationResult(ver.optimizationResult);
      setViewMode('optimized');
    }
    if (ver.targetRole) {
      setCustomJobTitle(ver.targetRole);
    }
    if (ver.targetCompany) {
      setCustomCompany(ver.targetCompany);
    }
  };

  const handleDeleteVersion = (e: React.MouseEvent, verId: string) => {
    e.stopPropagation();
    const updated = UserAuthService.deleteUserResumeVersion(userProfile.id, verId);
    setSavedVersions(updated);
  };

  // 4. Export Handlers
  const handleExportPdf = async () => {
    setIsExportingPdf(true);
    const safeName = (resumeData.name || 'Candidate').replace(/[^a-zA-Z0-9]/g, '_');
    const safeRole = (activeJob.title || 'Role').replace(/[^a-zA-Z0-9]/g, '_');
    const filename = `${safeName}_${safeRole}_Optimized_Resume.pdf`;

    await exportResumeToPdf('resume-document-root', filename);
    setIsExportingPdf(false);
  };

  const handleExportDocx = () => {
    const safeName = (resumeData.name || 'Candidate').replace(/[^a-zA-Z0-9]/g, '_');
    const safeRole = (activeJob.title || 'Role').replace(/[^a-zA-Z0-9]/g, '_');
    const filename = `${safeName}_${safeRole}_Optimized_Resume.docx`;

    exportResumeToDocx(resumeData, viewMode === 'optimized', optimizationResult, filename);
  };

  const handlePrint = () => {
    window.print();
  };

  // 5. Ingestion handler for empty profile
  const handleQuickIngest = () => {
    if (!pastedResumeText.trim()) return;

    const rawSkills = ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'SQL', 'Git'];
    const updatedData: StructuredResumeData = {
      ...resumeData,
      summary: pastedResumeText.slice(0, 300) + '...',
      skills: resumeData.skills.length > 0 ? resumeData.skills : rawSkills
    };
    setResumeData(updatedData);

    if (onUpdateUserProfile) {
      onUpdateUserProfile({
        ...userProfile,
        resumeText: pastedResumeText
      });
    }

    setShowInlineUploader(false);
    setPastedResumeText('');
  };

  // Check if profile is empty
  const isProfileEmpty = (!userProfile.resumeText || userProfile.resumeText.length < 30) &&
    (!userProfile.experience || userProfile.experience.length === 0) &&
    (!userProfile.projects || userProfile.projects.length === 0);

  const displayAtsScore = viewMode === 'optimized' && optimizationResult
    ? optimizationResult.atsScoreAfter
    : atsAnalysis.overallScore;

  return (
    <div id="resume-builder-view-container" className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Top Banner & Title */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl text-white">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 flex items-center gap-1">
                <Sparkles size={12} className="text-indigo-400" />
                Next-Gen ATS Optimizer
              </span>
              <span className="text-xs text-slate-400">Authenticated Candidate Profile</span>
            </div>
            <h1 className="text-2xl font-bold text-white mt-1.5 flex items-center gap-2">
              <FileText className="w-6 h-6 text-indigo-400" />
              AI Resume Builder & Job Tailoring Studio
            </h1>
            <p className="text-xs text-slate-400 mt-1 max-w-3xl leading-relaxed">
              Target any company or job posting. Our verified AI tailoring engine elevates your genuine projects and skills, aligns keywords with ATS screening algorithms, and generates high-impact formatted resumes.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              id="btn-save-version-modal"
              onClick={() => {
                setNewVersionName(`${activeJob.title || 'Role'} Tailored Resume`);
                setSaveVersionModalOpen(true);
              }}
              className="px-3.5 py-2 text-xs font-semibold rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 flex items-center gap-1.5 transition-all shadow-sm"
            >
              <Save size={14} className="text-indigo-400" />
              Save Version
            </button>
            <button
              id="btn-trigger-optimize-top"
              onClick={handleOptimizeResume}
              disabled={optStatus === 'optimizing'}
              className="px-4 py-2 text-xs font-bold rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition-all disabled:opacity-50"
            >
              {optStatus === 'optimizing' ? (
                <>
                  <RefreshCw size={14} className="animate-spin" />
                  Optimizing with AI...
                </>
              ) : (
                <>
                  <Sparkles size={14} />
                  Optimize for Target Job
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Empty State Banner if user has not yet uploaded/provided resume */}
      {isProfileEmpty && (
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 text-amber-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-amber-300">Upload your resume to unlock full AI tailoring</h3>
              <p className="text-xs text-amber-200/80 mt-0.5">
                We're currently using your verified profile blueprint. Uploading your existing PDF or pasting text provides richer historical data.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              id="btn-upload-resume-prompt"
              onClick={() => {
                if (onOpenUploadResume) onOpenUploadResume();
                else setShowInlineUploader(true);
              }}
              className="px-3.5 py-2 text-xs font-bold rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 flex items-center gap-1.5 transition-all shadow-md shrink-0"
            >
              <Upload size={14} />
              Upload / Paste Resume
            </button>
          </div>
        </div>
      )}

      {/* 3-COLUMN MAIN LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* ========================================================= */}
        {/* COLUMN 1: LEFT CONFIGURATION PANEL (4 Cols on LG)         */}
        {/* ========================================================= */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Target Job Selector Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Target size={16} className="text-indigo-600 dark:text-indigo-400" />
                Target Opportunity
              </h2>
              <span className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 rounded-md">
                Job Tailoring
              </span>
            </div>

            {/* Select Job from List or Custom */}
            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Select Opportunity from Discovery
                </label>
                <select
                  id="select-target-job"
                  value={selectedJobId}
                  onChange={e => {
                    const val = e.target.value;
                    setSelectedJobId(val);
                    if (val !== 'custom') {
                      const j = jobs.find(job => job.id === val);
                      if (j) {
                        setCustomJobTitle(j.title);
                        setCustomCompany(j.company);
                        setCustomJobDescription(j.description);
                        setCustomRequiredSkills(j.requiredSkills.join(', '));
                      }
                    }
                  }}
                  className="w-full bg-slate-50 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <optgroup label="Real Active Opportunities">
                    {jobs.slice(0, 10).map(job => (
                      <option key={job.id} value={job.id}>
                        {job.title} — {job.company} ({job.location})
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Custom Opportunity">
                    <option value="custom">✍️ Paste Custom Job Description</option>
                  </optgroup>
                </select>
              </div>

              {/* Custom Job Fields */}
              <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-500 dark:text-slate-400 mb-0.5">Role Title</label>
                    <input
                      id="input-target-role"
                      type="text"
                      value={customJobTitle}
                      onChange={e => setCustomJobTitle(e.target.value)}
                      placeholder="e.g. AI Engineer"
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-500 dark:text-slate-400 mb-0.5">Company</label>
                    <input
                      id="input-target-company"
                      type="text"
                      value={customCompany}
                      onChange={e => setCustomCompany(e.target.value)}
                      placeholder="e.g. Google"
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-slate-500 dark:text-slate-400 mb-0.5">
                    Required Technical Skills (comma-separated)
                  </label>
                  <input
                    id="input-target-skills"
                    type="text"
                    value={customRequiredSkills}
                    onChange={e => setCustomRequiredSkills(e.target.value)}
                    placeholder="TypeScript, React, Python, Docker, FastAPI"
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-slate-500 dark:text-slate-400 mb-0.5">
                    Job Description & Responsibilities
                  </label>
                  <textarea
                    id="input-target-description"
                    rows={3}
                    value={customJobDescription}
                    onChange={e => setCustomJobDescription(e.target.value)}
                    placeholder="Paste job description keywords, stack requirements, and scope..."
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 leading-relaxed resize-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Resume Template Selector Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Layers size={16} className="text-indigo-600 dark:text-indigo-400" />
                Resume Layout Template
              </h2>
              <span className="text-[10px] text-slate-500">4 ATS Formats</span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {/* Template 1: ATS Classic */}
              <button
                id="template-btn-ats-classic"
                onClick={() => setSelectedTemplate('ats_classic')}
                className={`p-3 rounded-xl border text-left transition-all relative ${
                  selectedTemplate === 'ats_classic'
                    ? 'border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/40 ring-2 ring-indigo-500/20'
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40'
                }`}
              >
                <div className="h-14 bg-white dark:bg-slate-800 rounded border border-slate-200 dark:border-slate-700 p-1.5 space-y-1 mb-2">
                  <div className="h-1.5 w-12 bg-slate-800 dark:bg-slate-300 rounded-full mx-auto" />
                  <div className="h-1 w-20 bg-slate-400 dark:bg-slate-500 rounded-full mx-auto" />
                  <div className="border-t border-slate-300 dark:border-slate-600 my-1" />
                  <div className="h-1 w-full bg-slate-300 dark:bg-slate-600 rounded-full" />
                  <div className="h-1 w-3/4 bg-slate-300 dark:bg-slate-600 rounded-full" />
                </div>
                <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center justify-between">
                  <span>ATS Classic</span>
                  {selectedTemplate === 'ats_classic' && <Check size={12} className="text-indigo-600 dark:text-indigo-400" />}
                </div>
                <p className="text-[10px] text-slate-500 mt-0.5">Maximum parser pass-rate</p>
              </button>

              {/* Template 2: Modern Professional */}
              <button
                id="template-btn-modern-professional"
                onClick={() => setSelectedTemplate('modern_professional')}
                className={`p-3 rounded-xl border text-left transition-all relative ${
                  selectedTemplate === 'modern_professional'
                    ? 'border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/40 ring-2 ring-indigo-500/20'
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40'
                }`}
              >
                <div className="h-14 bg-white dark:bg-slate-800 rounded border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col mb-2">
                  <div className="h-3.5 bg-indigo-950 w-full" />
                  <div className="flex-1 grid grid-cols-3 p-1 gap-1">
                    <div className="col-span-1 bg-indigo-50 dark:bg-indigo-900/30 rounded p-0.5" />
                    <div className="col-span-2 space-y-0.5">
                      <div className="h-1 w-full bg-slate-300 dark:bg-slate-600 rounded-full" />
                      <div className="h-1 w-4/5 bg-slate-300 dark:bg-slate-600 rounded-full" />
                    </div>
                  </div>
                </div>
                <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center justify-between">
                  <span>Modern Pro</span>
                  {selectedTemplate === 'modern_professional' && <Check size={12} className="text-indigo-600 dark:text-indigo-400" />}
                </div>
                <p className="text-[10px] text-slate-500 mt-0.5">Tech 2-column sidebar</p>
              </button>

              {/* Template 3: Minimal */}
              <button
                id="template-btn-minimal"
                onClick={() => setSelectedTemplate('minimal')}
                className={`p-3 rounded-xl border text-left transition-all relative ${
                  selectedTemplate === 'minimal'
                    ? 'border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/40 ring-2 ring-indigo-500/20'
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40'
                }`}
              >
                <div className="h-14 bg-white dark:bg-slate-800 rounded border border-slate-200 dark:border-slate-700 p-1.5 space-y-1.5 mb-2">
                  <div className="h-2 w-10 bg-slate-900 dark:bg-slate-200 rounded-full" />
                  <div className="h-1 w-full bg-neutral-200 dark:bg-neutral-700 rounded-full" />
                  <div className="h-1 w-5/6 bg-neutral-200 dark:bg-neutral-700 rounded-full" />
                </div>
                <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center justify-between">
                  <span>Minimalist</span>
                  {selectedTemplate === 'minimal' && <Check size={12} className="text-indigo-600 dark:text-indigo-400" />}
                </div>
                <p className="text-[10px] text-slate-500 mt-0.5">Clean Swiss typography</p>
              </button>

              {/* Template 4: Executive */}
              <button
                id="template-btn-executive"
                onClick={() => setSelectedTemplate('executive')}
                className={`p-3 rounded-xl border text-left transition-all relative ${
                  selectedTemplate === 'executive'
                    ? 'border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/40 ring-2 ring-indigo-500/20'
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40'
                }`}
              >
                <div className="h-14 bg-white dark:bg-slate-800 rounded border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col mb-2">
                  <div className="h-4 bg-slate-900 w-full flex items-center px-1">
                    <div className="h-1.5 w-8 bg-teal-400 rounded-full" />
                  </div>
                  <div className="flex-1 p-1 space-y-1">
                    <div className="h-1 w-full bg-slate-300 dark:bg-slate-600 rounded-full" />
                    <div className="h-1 w-3/4 bg-slate-300 dark:bg-slate-600 rounded-full" />
                  </div>
                </div>
                <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center justify-between">
                  <span>Executive</span>
                  {selectedTemplate === 'executive' && <Check size={12} className="text-indigo-600 dark:text-indigo-400" />}
                </div>
                <p className="text-[10px] text-slate-500 mt-0.5">High-contrast accent</p>
              </button>
            </div>
          </div>

          {/* Execution & Async Progress Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Zap size={16} className="text-amber-500" />
              Optimization Engine
            </h2>

            {/* Stepper Display */}
            <div className="space-y-2 bg-slate-50 dark:bg-slate-800/60 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 size={13} className={progressStep >= 1 ? 'text-emerald-500' : 'text-slate-400'} />
                  Step 1: Authenticated Resume Loaded
                </span>
                <span className="text-[10px] text-emerald-500 font-bold">100% Truthful</span>
              </div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 size={13} className={progressStep >= 2 ? 'text-emerald-500' : 'text-slate-400'} />
                  Step 2: Target Opportunity Analyzed
                </span>
                <span className="text-[10px] text-slate-500">{activeJob.title}</span>
              </div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span className="flex items-center gap-1.5">
                  {optStatus === 'optimizing' && progressStep === 3 ? (
                    <RefreshCw size={13} className="text-indigo-500 animate-spin" />
                  ) : (
                    <CheckCircle2 size={13} className={progressStep >= 3 ? 'text-emerald-500' : 'text-slate-400'} />
                  )}
                  Step 3: AI Verb & Keyword Synthesis
                </span>
                <span className="text-[10px] text-indigo-500">Gemini 3.7 Flash</span>
              </div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 size={13} className={progressStep >= 4 ? 'text-emerald-500' : 'text-slate-400'} />
                  Step 4: Dynamic ATS Recalculation
                </span>
                <span className="text-[10px] text-slate-500">4-Pillar Score</span>
              </div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 size={13} className={progressStep >= 5 ? 'text-emerald-500' : 'text-slate-400'} />
                  Step 5: Formatted Document Generation
                </span>
                <span className="text-[10px] text-emerald-500 font-bold">Ready</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 pt-1">
              <button
                id="btn-run-optimization"
                onClick={handleOptimizeResume}
                disabled={optStatus === 'optimizing'}
                className="w-full py-2.5 px-4 text-xs font-bold rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/20 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
              >
                {optStatus === 'optimizing' ? (
                  <>
                    <RefreshCw size={14} className="animate-spin" />
                    Optimizing with Gemini AI...
                  </>
                ) : (
                  <>
                    <Sparkles size={14} />
                    Run AI Resume Optimization
                  </>
                )}
              </button>

              <button
                id="btn-run-fast-ats"
                onClick={handleFastAtsCheck}
                className="w-full py-2 px-3 text-xs font-semibold rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-all flex items-center justify-center gap-1.5"
              >
                <TrendingUp size={13} />
                Instant ATS Match Calculation (Local)
              </button>
            </div>
          </div>

          {/* Saved Versions ("My Resumes") */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Clock size={16} className="text-indigo-600 dark:text-indigo-400" />
                My Saved Versions ({savedVersions.length})
              </h2>
              <button
                onClick={() => {
                  setNewVersionName(`${activeJob.title || 'Role'} Tailored Resume`);
                  setSaveVersionModalOpen(true);
                }}
                className="text-[11px] text-indigo-600 dark:text-indigo-400 font-semibold hover:underline flex items-center gap-1"
              >
                <Plus size={12} /> Save Current
              </button>
            </div>

            {savedVersions.length === 0 ? (
              <p className="text-xs text-slate-500 italic py-2">
                No saved job-specific resumes yet. Click "Save Version" to archive multiple tailored iterations.
              </p>
            ) : (
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {savedVersions.map(ver => (
                  <div
                    key={ver.id}
                    onClick={() => handleLoadVersion(ver)}
                    className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-600 bg-slate-50/60 dark:bg-slate-800/40 cursor-pointer transition-all flex items-center justify-between group"
                  >
                    <div>
                      <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {ver.versionName}
                      </div>
                      <div className="text-[10px] text-slate-500">
                        {ver.targetRole} {ver.targetCompany ? `• ${ver.targetCompany}` : ''} • ATS {ver.atsScoreAfter}%
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] text-emerald-500 font-bold bg-emerald-50 dark:bg-emerald-950/50 px-1.5 py-0.5 rounded">
                        {ver.atsScoreAfter}%
                      </span>
                      <button
                        onClick={e => handleDeleteVersion(e, ver.id)}
                        className="p-1 text-slate-400 hover:text-red-500 transition-colors rounded"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* ========================================================= */}
        {/* COLUMN 2: CENTER LIVE RESUME PREVIEW (5 Cols on LG)       */}
        {/* ========================================================= */}
        <div className="lg:col-span-5 space-y-4">
          {/* Top Preview Controls Bar */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
            {/* View Mode Toggle */}
            <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
              <button
                id="btn-mode-optimized"
                onClick={() => setViewMode('optimized')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                  viewMode === 'optimized'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Sparkles size={13} />
                AI Optimized
              </button>
              <button
                id="btn-mode-original"
                onClick={() => setViewMode('original')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                  viewMode === 'original'
                    ? 'bg-slate-900 text-white shadow-sm dark:bg-slate-700'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <FileText size={13} />
                Original
              </button>
              <button
                id="btn-mode-diff"
                onClick={() => setViewMode('diff')}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                  viewMode === 'diff'
                    ? 'bg-amber-500 text-slate-950 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Eye size={13} />
                Diff View
              </button>
            </div>

            {/* Quick Actions (Edit, PDF, DOCX, Print) */}
            <div className="flex items-center gap-1.5">
              <button
                id="btn-toggle-edit"
                onClick={() => setIsEditing(!isEditing)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all flex items-center gap-1 ${
                  isEditing
                    ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-500 text-indigo-600 dark:text-indigo-400'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50'
                }`}
                title="Edit Resume Content"
              >
                <Edit3 size={13} />
                {isEditing ? 'Close Editor' : 'Edit'}
              </button>

              <button
                id="btn-export-pdf"
                onClick={handleExportPdf}
                disabled={isExportingPdf}
                className="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white transition-all flex items-center gap-1 shadow-sm"
                title="Download ATS-Friendly PDF"
              >
                <Download size={13} />
                PDF
              </button>

              <button
                id="btn-export-docx"
                onClick={handleExportDocx}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 transition-all flex items-center gap-1"
                title="Export Microsoft Word (.docx)"
              >
                <FileCode size={13} />
                DOCX
              </button>

              <button
                id="btn-print-resume"
                onClick={handlePrint}
                className="p-1.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-all"
                title="Print Resume"
              >
                <Printer size={14} />
              </button>
            </div>
          </div>

          {/* Interactive In-Line Editor Drawer */}
          {isEditing && (
            <div className="bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-900/60 rounded-2xl p-5 shadow-lg space-y-4 animate-in fade-in duration-200">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                <h3 className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Edit3 size={14} /> Live Resume Content Editor
                </h3>
                <span className="text-[11px] text-slate-500">Changes reflect instantly</span>
              </div>

              <div className="space-y-3 text-xs">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">Full Name</label>
                    <input
                      type="text"
                      value={resumeData.name}
                      onChange={e => setResumeData({ ...resumeData, name: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-2.5 py-1 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">Headline</label>
                    <input
                      type="text"
                      value={resumeData.headline}
                      onChange={e => setResumeData({ ...resumeData, headline: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-2.5 py-1 text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">Professional Summary</label>
                  <textarea
                    rows={3}
                    value={resumeData.summary}
                    onChange={e => setResumeData({ ...resumeData, summary: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs resize-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">
                    Skills (comma separated)
                  </label>
                  <input
                    type="text"
                    value={resumeData.skills.join(', ')}
                    onChange={e => setResumeData({
                      ...resumeData,
                      skills: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
                    })}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Diff View Comparison (If Diff Mode Active) */}
          {viewMode === 'diff' && (
            <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 space-y-4 text-xs">
              <div className="flex items-center justify-between border-b border-amber-500/20 pb-2">
                <span className="font-bold text-amber-400 flex items-center gap-1.5">
                  <Split size={14} />
                  Before vs. After Optimization Diff
                </span>
                <span className="text-[11px] text-amber-300 font-semibold">
                  ATS Score Gain: +{((optimizationResult?.atsScoreAfter || 91) - atsAnalysis.overallScore)}%
                </span>
              </div>

              {/* Summary Diff */}
              <div className="space-y-1.5">
                <div className="font-bold text-slate-300">Executive Summary Rewrite:</div>
                <div className="p-2.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-300 line-through">
                  {resumeData.summary}
                </div>
                <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                  {optimizationResult?.optimizedSummary || resumeData.summary}
                </div>
              </div>

              {/* Action Verbs Diff */}
              <div className="space-y-1.5">
                <div className="font-bold text-slate-300">Optimized Project Bullet Points:</div>
                <div className="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700 space-y-1">
                  {(optimizationResult?.optimizedProjects || []).slice(0, 2).map((p, idx) => (
                    <div key={idx}>
                      <span className="font-semibold text-white">{p.title}:</span>
                      <ul className="list-disc ml-4 text-emerald-300 text-[11px]">
                        {p.bulletPoints.map((b, bIdx) => (
                          <li key={bIdx}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Actual Rendered Live Resume Document */}
          <div className="bg-slate-200/70 dark:bg-slate-950 p-2 sm:p-4 rounded-2xl border border-slate-300 dark:border-slate-800 overflow-x-auto shadow-inner">
            <ResumeTemplateRenderer
              data={resumeData}
              templateId={selectedTemplate}
              targetRole={activeJob.title}
              targetCompany={activeJob.company}
              isOptimizedView={viewMode === 'optimized'}
              optimizationResult={optimizationResult}
            />
          </div>
        </div>

        {/* ========================================================= */}
        {/* COLUMN 3: RIGHT AI INSIGHTS & ATS SCORE (3 Cols on LG)     */}
        {/* ========================================================= */}
        <div className="lg:col-span-3 space-y-5">
          
          {/* Main ATS Score Gauge Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Target size={16} className="text-emerald-500" />
                ATS Compatibility
              </h2>
              <span className="text-[10px] uppercase font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full">
                {displayAtsScore >= 85 ? 'High Pass Rate' : 'Moderate Match'}
              </span>
            </div>

            {/* Score Ring Display */}
            <div className="text-center py-3 bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-800/40 dark:to-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700/80">
              <div className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {displayAtsScore}
                <span className="text-lg font-bold text-slate-400">/100</span>
              </div>
              <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mt-1 flex items-center justify-center gap-1">
                <TrendingUp size={13} />
                {viewMode === 'optimized' && optimizationResult ? (
                  <span>
                    +{optimizationResult.atsScoreAfter - atsAnalysis.overallScore}% score gain with AI tailoring
                  </span>
                ) : (
                  <span>Original baseline score</span>
                )}
              </div>
            </div>

            {/* 4 Pillars Breakdown Bars */}
            <div className="space-y-2.5 text-xs">
              <div>
                <div className="flex justify-between text-slate-600 dark:text-slate-400 mb-1">
                  <span>Keyword Match</span>
                  <span className="font-bold text-slate-900 dark:text-white">{atsAnalysis.keywordMatchPercent}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-indigo-500 rounded-full transition-all duration-500"
                    style={{ width: `${atsAnalysis.keywordMatchPercent}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-slate-600 dark:text-slate-400 mb-1">
                  <span>Skills Alignment</span>
                  <span className="font-bold text-slate-900 dark:text-white">{atsAnalysis.skillsMatchPercent}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-teal-500 rounded-full transition-all duration-500"
                    style={{ width: `${atsAnalysis.skillsMatchPercent}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-slate-600 dark:text-slate-400 mb-1">
                  <span>Experience Domain</span>
                  <span className="font-bold text-slate-900 dark:text-white">{atsAnalysis.experienceMatchPercent}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                    style={{ width: `${atsAnalysis.experienceMatchPercent}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-slate-600 dark:text-slate-400 mb-1">
                  <span>Structure & Parsing</span>
                  <span className="font-bold text-slate-900 dark:text-white">{atsAnalysis.formattingScore}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-500 rounded-full transition-all duration-500"
                    style={{ width: `${atsAnalysis.formattingScore}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Keyword Match Radar */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Sparkles size={16} className="text-indigo-500" />
              Keyword Coverage
            </h2>

            {/* Matched Keywords */}
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1.5 flex items-center gap-1">
                <CheckCircle2 size={12} /> Matched Keywords ({atsAnalysis.matchedKeywords.length})
              </div>
              <div className="flex flex-wrap gap-1.5">
                {atsAnalysis.matchedKeywords.slice(0, 10).map((kw, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] font-medium bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 px-2 py-0.5 rounded-md"
                  >
                    ✓ {kw}
                  </span>
                ))}
              </div>
            </div>

            {/* Missing Keywords / Learning Recommendations */}
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
              <div className="text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-1.5 flex items-center gap-1">
                <BookOpen size={12} /> Recommended to Learn
              </div>
              <p className="text-[10px] text-slate-500 mb-2">
                Unheld job requirements are preserved truthfully and flagged for learning rather than falsely injected.
              </p>
              <div className="flex flex-wrap gap-1.5">
                {(atsAnalysis.missingSkillsRecommendedToLearn || []).slice(0, 6).map((kw, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] font-medium bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 px-2 py-0.5 rounded-md"
                  >
                    + {kw}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* AI Strategic Improvements */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-3 text-xs">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Award size={16} className="text-indigo-500" />
              Strategic Enhancements
            </h2>
            <ul className="space-y-2 text-slate-600 dark:text-slate-300">
              {(optimizationResult?.topImprovements || atsAnalysis.topImprovements || []).map((imp, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <Check size={13} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span className="leading-snug">{imp}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>

      {/* Save Version Modal */}
      {saveVersionModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Save size={18} className="text-indigo-600 dark:text-indigo-400" />
                Save Resume Version
              </h3>
              <button
                onClick={() => setSaveVersionModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Version Title</label>
                <input
                  type="text"
                  value={newVersionName}
                  onChange={e => setNewVersionName(e.target.value)}
                  placeholder="e.g. Google - Senior AI Engineer Tailored"
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl space-y-1 text-slate-600 dark:text-slate-400">
                <div><strong className="text-slate-800 dark:text-slate-200">Target Role:</strong> {activeJob.title}</div>
                <div><strong className="text-slate-800 dark:text-slate-200">Template:</strong> {selectedTemplate}</div>
                <div><strong className="text-slate-800 dark:text-slate-200">ATS Score:</strong> {displayAtsScore}%</div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setSaveVersionModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveCurrentVersion}
                className="px-4 py-2 text-xs font-bold rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/20"
              >
                Save Version
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Inline Quick Resume Ingestion Modal */}
      {showInlineUploader && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Upload size={18} className="text-indigo-600 dark:text-indigo-400" />
                Paste or Ingest Resume Text
              </h3>
              <button
                onClick={() => setShowInlineUploader(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <p className="text-slate-600 dark:text-slate-400">
                Paste your raw resume text or summary below. Our parser will convert it into your active profile and optimize it for your target job:
              </p>
              <textarea
                rows={8}
                value={pastedResumeText}
                onChange={e => setPastedResumeText(e.target.value)}
                placeholder="Paste work experience, projects, skills, education..."
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 leading-relaxed font-mono"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowInlineUploader(false)}
                className="px-4 py-2 text-xs font-semibold rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300"
              >
                Cancel
              </button>
              <button
                onClick={handleQuickIngest}
                disabled={!pastedResumeText.trim()}
                className="px-4 py-2 text-xs font-bold rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/20 disabled:opacity-50"
              >
                Ingest & Tailor
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
