import React, { useState } from 'react';
import {
  X,
  Sparkles,
  Upload,
  FileText,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Briefcase,
  GraduationCap,
  Sliders,
  DollarSign,
  HeartHandshake,
  Loader2
} from 'lucide-react';
import { UserProfile, WorkMode } from '../types';
import { CANONICAL_SKILLS } from '../data/mockDataset';
import { callServerGeminiApi } from '../services/aiServices';

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentProfile: UserProfile;
  onSaveProfile: (profile: UserProfile) => void;
  isHighContrast: boolean;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  isOpen,
  onClose,
  currentProfile,
  onSaveProfile,
  isHighContrast
}) => {
  const [step, setStep] = useState<number>(1);
  const [isParsingResume, setIsParsingResume] = useState(false);

  // Form State
  const [name, setName] = useState(currentProfile.name);
  const [email, setEmail] = useState(currentProfile.email);
  const [degree, setDegree] = useState(currentProfile.education[0]?.degree || 'Bachelor of Technology (B.Tech)');
  const [branch, setBranch] = useState(currentProfile.education[0]?.fieldOfStudy || 'Computer Science and Engineering');
  const [gradYear, setGradYear] = useState(currentProfile.education[0]?.graduationYear || 2026);
  const [headline, setHeadline] = useState(currentProfile.headline);

  const [resumeText, setResumeText] = useState(
    currentProfile.resumeText ||
      `Arjun Sharma | Final Year Computer Science Student
Email: arjun.sharma@campus.edu | GitHub: github.com/arjun-sharma

EDUCATION:
National Institute of Technology — B.Tech in CSE (2022 - 2026) | CGPA: 8.8/10

TECHNICAL SKILLS:
- Languages: Python, JavaScript, TypeScript, SQL, C++
- AI & Frameworks: PyTorch, Machine Learning, Large Language Models (LLMs), FastAPI, React, Node.js
- Cloud & Tools: Docker, AWS, PostgreSQL, Git, Linux, REST APIs

EXPERIENCE:
Machine Learning Intern @ NeuroTech Labs (May 2025 - Aug 2025)
- Fine-tuned open-source LLMs using LoRA/QLoRA for automated ticket triaging.
- Reduced inference latency by 35% using ONNX runtime and FastAPI microservices.

PROJECTS:
- MediVision AI: Multimodal healthcare assistant using React, FastAPI, and Qdrant vector database.
- StreamFlow: Distributed telemetry pipeline with Kafka and Apache Spark.`
  );

  const [skills, setSkills] = useState<{ name: string; proficiency: number; category: string }[]>(
    currentProfile.technicalSkills
  );
  const [preferredRoles, setPreferredRoles] = useState<string[]>(currentProfile.preferences.preferredRoles);
  const [workModes, setWorkModes] = useState<WorkMode[]>(currentProfile.preferences.workMode);
  const [expectedSalaryMin, setExpectedSalaryMin] = useState<number>(currentProfile.preferences.expectedSalaryMinLpa);
  const [expectedSalaryMax, setExpectedSalaryMax] = useState<number>(currentProfile.preferences.expectedSalaryMaxLpa);
  const [wlbImportance, setWlbImportance] = useState<number>(currentProfile.preferences.workLifeBalanceImportance);
  const [growthImportance, setGrowthImportance] = useState<number>(currentProfile.preferences.careerGrowthImportance);

  if (!isOpen) return null;

  const handleAiParseResume = async () => {
    if (!resumeText.trim()) return;
    setIsParsingResume(true);
    try {
      const res = await callServerGeminiApi('parse-resume', { resumeText });
      if (res.success && res.data) {
        const d = res.data;
        if (d.name) setName(d.name);
        if (d.headline) setHeadline(d.headline);
        if (d.technicalSkills && Array.isArray(d.technicalSkills)) {
          setSkills(d.technicalSkills);
        }
        if (d.education && d.education.length > 0) {
          setDegree(d.education[0].degree || degree);
          setBranch(d.education[0].fieldOfStudy || branch);
          setGradYear(d.education[0].graduationYear || gradYear);
        }
      }
    } catch (err) {
      console.warn('AI Resume Parse fallback:', err);
    } finally {
      setIsParsingResume(false);
      setStep(3); // Advance to skills step
    }
  };

  const handleToggleSkill = (skillName: string) => {
    const exists = skills.some(s => s.name.toLowerCase() === skillName.toLowerCase());
    if (exists) {
      setSkills(skills.filter(s => s.name.toLowerCase() !== skillName.toLowerCase()));
    } else {
      setSkills([...skills, { name: skillName, proficiency: 75, category: 'Technical Skill' }]);
    }
  };

  const handleUpdateProficiency = (skillName: string, val: number) => {
    setSkills(skills.map(s => s.name === skillName ? { ...s, proficiency: val } : s));
  };

  const handleToggleWorkMode = (mode: WorkMode) => {
    if (workModes.includes(mode)) {
      if (workModes.length > 1) setWorkModes(workModes.filter(m => m !== mode));
    } else {
      setWorkModes([...workModes, mode]);
    }
  };

  const handleFinalSubmit = () => {
    const updated: UserProfile = {
      ...currentProfile,
      name,
      email,
      headline,
      education: [
        {
          id: 'edu_primary',
          degree,
          fieldOfStudy: branch,
          institution: 'Technology University',
          graduationYear: Number(gradYear),
          gradeGpa: '8.8 / 10 CGPA'
        }
      ],
      technicalSkills: skills,
      resumeText,
      preferences: {
        ...currentProfile.preferences,
        preferredRoles,
        workMode: workModes,
        expectedSalaryMinLpa: Number(expectedSalaryMin),
        expectedSalaryMaxLpa: Number(expectedSalaryMax),
        workLifeBalanceImportance: Number(wlbImportance),
        careerGrowthImportance: Number(growthImportance)
      },
      careerReadinessScore: Math.min(96, Math.max(65, Math.round(skills.length * 4.5 + 30)))
    };

    onSaveProfile(updated);
    onClose();
  };

  return (
    <div
      id="onboarding-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`relative w-full max-w-3xl rounded-2xl border shadow-2xl p-6 sm:p-8 my-8 transition-all ${
          isHighContrast
            ? 'bg-black border-yellow-400 text-yellow-300'
            : 'bg-slate-900 border-slate-700 text-slate-100'
        }`}
      >
        {/* Top Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-semibold border border-indigo-500/30">
                Step {step} of 4
              </span>
              <h2 className="text-lg font-bold text-white">AI Profile Onboarding & Resume Parser</h2>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Set up your profile to activate continuous job matching, skill gap discovery, and salary predictions
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator Progress Bar */}
        <div className="w-full bg-slate-800 h-1.5 rounded-full my-6 overflow-hidden">
          <div
            className="bg-gradient-to-r from-indigo-500 to-cyan-400 h-full transition-all duration-300"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>

        {/* Step 1: Basic Info */}
        {step === 1 && (
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white flex items-center space-x-2">
              <GraduationCap className="w-4 h-4 text-indigo-400" />
              <span>Personal Details & Academic Background</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:ring-2 focus:ring-indigo-500"
                  placeholder="e.g. Arjun Sharma"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:ring-2 focus:ring-indigo-500"
                  placeholder="arjun@university.edu"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Degree</label>
                <input
                  type="text"
                  value={degree}
                  onChange={e => setDegree(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Branch / Specialization</label>
                <input
                  type="text"
                  value={branch}
                  onChange={e => setBranch(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Graduation Batch Year</label>
                <input
                  type="number"
                  value={gradYear}
                  onChange={e => setGradYear(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Headline</label>
                <input
                  type="text"
                  value={headline}
                  onChange={e => setHeadline(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Resume Parser */}
        {step === 2 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-white flex items-center space-x-2">
                <FileText className="w-4 h-4 text-indigo-400" />
                <span>Upload or Paste Resume for Instant AI Extraction</span>
              </h3>
              <span className="text-[11px] text-slate-400">Powered by Gemini 3.7 Flash</span>
            </div>

            <div className="p-4 rounded-xl bg-slate-800/60 border border-dashed border-slate-700 text-center space-y-2">
              <Upload className="w-8 h-8 text-indigo-400 mx-auto" />
              <p className="text-xs text-slate-300">
                Paste your resume text below or use pre-loaded sample text to test AI feature extraction
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Resume Content (Text / Markdown / Copy-Paste)
              </label>
              <textarea
                rows={8}
                value={resumeText}
                onChange={e => setResumeText(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 text-xs font-mono focus:ring-2 focus:ring-indigo-500"
                placeholder="Paste full resume here..."
              />
            </div>

            <button
              id="run-ai-resume-parser-btn"
              onClick={handleAiParseResume}
              disabled={isParsingResume || !resumeText.trim()}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-semibold text-xs flex items-center justify-center space-x-2 transition-all shadow-md"
            >
              {isParsingResume ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Extracting Skills, Education & Experience with AI...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Parse Resume & Auto-Populate Profile</span>
                </>
              )}
            </button>
          </div>
        )}

        {/* Step 3: Technical Skills & Proficiency */}
        {step === 3 && (
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white flex items-center space-x-2">
              <Sliders className="w-4 h-4 text-indigo-400" />
              <span>Select Technical Skills & Set Current Proficiencies</span>
            </h3>

            {/* Quick Skill Selector Chips */}
            <div>
              <p className="text-xs text-slate-400 mb-2">Click skills to add or remove:</p>
              <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto p-2 bg-slate-800/40 rounded-xl border border-slate-800">
                {CANONICAL_SKILLS.slice(0, 30).map(s => {
                  const isSelected = skills.some(item => item.name.toLowerCase() === s.toLowerCase());
                  return (
                    <button
                      key={s}
                      onClick={() => handleToggleSkill(s)}
                      className={`text-xs px-2.5 py-1 rounded-lg transition-all ${
                        isSelected
                          ? 'bg-indigo-600 text-white font-semibold'
                          : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                      }`}
                    >
                      {isSelected ? '✓ ' : '+ '}{s}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Proficiency Sliders */}
            <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
              {skills.map(s => (
                <div key={s.name} className="p-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-slate-200">{s.name}</span>
                    <span className="text-indigo-400 font-bold">{s.proficiency}%</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={s.proficiency}
                    onChange={e => handleUpdateProficiency(s.name, Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 4: Preferences & Career Goals */}
        {step === 4 && (
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white flex items-center space-x-2">
              <Briefcase className="w-4 h-4 text-indigo-400" />
              <span>Career Preferences & Work-Life Balance Weights</span>
            </h3>

            {/* Work Mode */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Work Mode Preference (Select all that apply)
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['Remote', 'Hybrid', 'On-site'] as WorkMode[]).map(mode => (
                  <button
                    key={mode}
                    onClick={() => handleToggleWorkMode(mode)}
                    className={`py-2 px-3 rounded-xl border text-xs font-semibold transition-all ${
                      workModes.includes(mode)
                        ? 'bg-indigo-600/30 border-indigo-500 text-indigo-300'
                        : 'bg-slate-800 border-slate-700 text-slate-400'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            {/* Expected Salary Range */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Min Expected Salary (LPA)</label>
                <div className="flex items-center bg-slate-800 rounded-xl px-3 border border-slate-700">
                  <span className="text-slate-400 text-xs mr-1">₹</span>
                  <input
                    type="number"
                    value={expectedSalaryMin}
                    onChange={e => setExpectedSalaryMin(Number(e.target.value))}
                    className="w-full py-2 bg-transparent text-white text-xs focus:outline-none"
                  />
                  <span className="text-slate-400 text-xs">LPA</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Target Ideal Salary (LPA)</label>
                <div className="flex items-center bg-slate-800 rounded-xl px-3 border border-slate-700">
                  <span className="text-slate-400 text-xs mr-1">₹</span>
                  <input
                    type="number"
                    value={expectedSalaryMax}
                    onChange={e => setExpectedSalaryMax(Number(e.target.value))}
                    className="w-full py-2 bg-transparent text-white text-xs focus:outline-none"
                  />
                  <span className="text-slate-400 text-xs">LPA</span>
                </div>
              </div>
            </div>

            {/* Tradeoff Sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700">
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-semibold text-slate-200">Work-Life Balance Priority</span>
                  <span className="text-emerald-400 font-bold">{wlbImportance}/10</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={wlbImportance}
                  onChange={e => setWlbImportance(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
              </div>

              <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700">
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-semibold text-slate-200">Career Growth Velocity Priority</span>
                  <span className="text-cyan-400 font-bold">{growthImportance}/10</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={growthImportance}
                  onChange={e => setGrowthImportance(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                />
              </div>
            </div>
          </div>
        )}

        {/* Footer Navigation */}
        <div className="flex items-center justify-between pt-6 mt-6 border-t border-slate-800">
          {step > 1 ? (
            <button
              onClick={() => setStep(step - 1)}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center space-x-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <button
              onClick={() => setStep(step + 1)}
              className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center space-x-1.5 shadow-md"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              id="complete-onboarding-btn"
              onClick={handleFinalSubmit}
              className="px-6 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold flex items-center space-x-2 shadow-lg"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Save Profile & Launch Career Intelligence</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
