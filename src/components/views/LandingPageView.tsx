import React from 'react';
import {
  Sparkles,
  Briefcase,
  Target,
  Scale,
  Mic,
  Users,
  Database,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  FileText,
  TrendingUp,
  Cpu,
  BarChart3,
  Compass,
  Play
} from 'lucide-react';

interface LandingPageViewProps {
  onGetStarted: () => void;
  onSignIn: () => void;
  onExploreDemo: () => void;
  isHighContrast: boolean;
}

export const LandingPageView: React.FC<LandingPageViewProps> = ({
  onGetStarted,
  onSignIn,
  onExploreDemo,
  isHighContrast
}) => {
  const CORE_FEATURES = [
    {
      icon: Briefcase,
      title: 'Intelligent Job Discovery',
      description: 'Continuous multi-dimensional matching across 100+ verified engineering roles with deep skill & compensation breakdowns.',
      badge: 'Real-Time'
    },
    {
      icon: Target,
      title: 'Dynamic Skill Gap Analyzer',
      description: 'Calculates exact technical and domain proficiencies required for your target role compared directly against your uploaded resume.',
      badge: 'AI Engine'
    },
    {
      icon: Scale,
      title: 'Salary vs. Happiness Matrix',
      description: 'Unique 4-quadrant trade-off model balancing compensation, work-life balance, remote flexibility, and team culture.',
      badge: 'Decision Science'
    },
    {
      icon: Users,
      title: 'AI Mentor Matching',
      description: 'Matches senior industry engineers and leaders precisely aligned to bridge your specific missing skills and career milestones.',
      badge: 'Precision Match'
    },
    {
      icon: Database,
      title: 'Continuous Job Intelligence',
      description: '24/7 ingestion pipeline streaming 6,060+ feeds across ATS platforms, company portals, and verified networks.',
      badge: '6,060+ Feeds'
    },
    {
      icon: Mic,
      title: 'Voice-First Accessibility',
      description: 'Hands-free voice assistant with Web Speech synthesis, screen reader optimization, and customizable keyboard shortcuts.',
      badge: 'Alt+V HUD'
    },
    {
      icon: Cpu,
      title: 'AI Interview Simulator',
      description: 'Realistic technical, system design, and behavioral mock interviews grounded directly in your resume projects.',
      badge: 'Project Grounded'
    },
    {
      icon: FileText,
      title: 'ATS Resume Builder & Scoring',
      description: 'Instant keyword optimization, ATS compatibility score checks, and tailored resume bullet improvements.',
      badge: 'ATS 90%+'
    }
  ];

  const HOW_IT_WORKS = [
    {
      step: '01',
      title: 'Create Account & Upload Resume',
      description: 'Upload your PDF or DOCX resume. Our parsing engine extracts your verified skills, projects, and work experiences without hallucinating.'
    },
    {
      step: '02',
      title: 'Review Extracted Profile',
      description: 'Verify your extracted milestones, add missing projects, set salary expectations, and define your target career roles.'
    },
    {
      step: '03',
      title: 'Activate Personalized Intelligence',
      description: 'Get tailored job compatibility scores, dynamic skill gap roadmaps, salary projections, and AI mock interview sessions.'
    }
  ];

  return (
    <div
      id="landing-page-root"
      className={`min-h-screen ${
        isHighContrast
          ? 'bg-black text-yellow-300'
          : 'bg-slate-950 text-slate-100 selection:bg-indigo-500 selection:text-white'
      }`}
    >
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/20 text-white font-bold text-lg">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="font-extrabold text-lg text-white tracking-tight">CareerOS</span>
              <span className="ml-2 text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                AI Career Intelligence
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-3 sm:space-x-4">
            <button
              id="landing-demo-btn"
              onClick={onExploreDemo}
              className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-400 hover:text-white bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all"
            >
              <Play className="w-3.5 h-3.5 text-indigo-400" />
              <span>Explore Demo Sandbox</span>
            </button>

            <button
              id="landing-signin-btn"
              onClick={onSignIn}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-200 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-700 transition-all"
            >
              Sign In
            </button>

            <button
              id="landing-signup-btn"
              onClick={onGetStarted}
              className="px-4 sm:px-5 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 shadow-md shadow-indigo-600/30 transition-all flex items-center space-x-1.5"
            >
              <span>Get Started Free</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-16 pb-20 sm:pt-24 sm:pb-28 overflow-hidden">
        {/* Subtle Background Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-600/15 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-indigo-950/60 border border-indigo-500/30 text-indigo-300 text-xs font-semibold shadow-inner">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span>Next-Generation Career Intelligence & Decision Science</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight sm:leading-none">
            The Operating System for <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-indigo-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
              Your Engineering Career
            </span>
          </h1>

          <p className="max-w-3xl mx-auto text-sm sm:text-base text-slate-400 leading-relaxed">
            Upload your resume to instantly unlock personalized job matching, dynamic skill gap roadmaps,
            salary vs. happiness trade-off science, and AI interview simulators grounded directly in your real projects.
          </p>

          {/* Primary Action Buttons */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              id="hero-get-started-btn"
              onClick={onGetStarted}
              className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-sm flex items-center justify-center space-x-2 shadow-xl shadow-indigo-600/30 transition-all hover:scale-105 active:scale-95"
            >
              <span>Upload Resume & Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              id="hero-signin-btn"
              onClick={onSignIn}
              className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-bold text-sm transition-all"
            >
              Sign In to Your Dashboard
            </button>
          </div>

          {/* Trust & Live Metrics Badges */}
          <div className="pt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
            <div className="flex items-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Zero Fake Profiles (Strict User Ownership)</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              <span>6,060+ Continuous Ingestion Feeds</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-indigo-400" />
              <span>Voice-First & Accessibility Ready</span>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 bg-slate-900/50 border-y border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-x-2 max-w-2xl mx-auto">
            <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-400">Simple 3-Step Flow</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">How CareerOS Works for You</h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              No generic templates. Every metric is computed dynamically from your authentic resume and career goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOW_IT_WORKS.map((step, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3 relative hover:border-slate-700 transition-all shadow-lg"
              >
                <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 text-indigo-400 font-extrabold text-sm flex items-center justify-center">
                  {step.step}
                </div>
                <h3 className="text-base font-bold text-white">{step.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400">Comprehensive Capabilities</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
              Complete Career Intelligence Architecture
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Built specifically for modern engineers, developers, and tech professionals navigating rapid market shifts.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CORE_FEATURES.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-indigo-500/40 transition-all space-y-3 shadow-lg group flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 group-hover:border-indigo-500/50 flex items-center justify-center text-indigo-400 transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                        {feat.badge}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-white group-hover:text-indigo-300 transition-colors">
                      {feat.title}
                    </h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to Action Footer Banner */}
      <section className="py-16 bg-gradient-to-r from-indigo-950 via-slate-900 to-indigo-950 border-t border-slate-800 text-center">
        <div className="max-w-3xl mx-auto px-4 space-y-6">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
            Ready to Build Your Personal Career Intelligence?
          </h3>
          <p className="text-xs sm:text-sm text-slate-300">
            Sign up in 30 seconds, upload your resume, and discover your true market compatibility today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              id="cta-signup-btn"
              onClick={onGetStarted}
              className="w-full sm:w-auto px-8 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-lg shadow-indigo-600/30 transition-all"
            >
              <span>Get Started — It's Free</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              id="cta-sandbox-btn"
              onClick={onExploreDemo}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-900 text-slate-300 hover:text-white border border-slate-700 font-semibold text-xs transition-all"
            >
              Explore Demo Sandbox Mode
            </button>
          </div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="py-6 border-t border-slate-900 bg-slate-950 text-center text-xs text-slate-500">
        <p>CareerOS © {new Date().getFullYear()} — AI Career Intelligence & Continuous Job Ingestion Operating System.</p>
      </footer>
    </div>
  );
};
