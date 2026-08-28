import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { VoiceAssistantModal } from './components/VoiceAssistantModal';
import { OnboardingModal } from './components/OnboardingModal';
import { AICareerCopilotDrawer } from './components/AICareerCopilotDrawer';

// Authentication & Onboarding Views
import { LandingPageView } from './components/views/LandingPageView';
import { AuthView } from './components/views/AuthView';
import { OnboardingWizardView } from './components/views/OnboardingWizardView';

// Core Dashboard & Career Views
import { DashboardView } from './components/views/DashboardView';
import { JobDiscoveryView } from './components/views/JobDiscoveryView';
import { SkillGapView } from './components/views/SkillGapView';
import { LearningPathView } from './components/views/LearningPathView';
import { SalaryHappinessView } from './components/views/SalaryHappinessView';
import { CareerPathView } from './components/views/CareerPathView';
import { InterviewSimulatorView } from './components/views/InterviewSimulatorView';
import { ResumeBuilderView } from './components/views/ResumeBuilderView';
import { MentorMatchingView } from './components/views/MentorMatchingView';
import { ApplicationTrackerView } from './components/views/ApplicationTrackerView';
import { MarketIntelligenceView } from './components/views/MarketIntelligenceView';
import { DatabaseSystemView } from './components/views/DatabaseSystemView';

// Data & Services
import {
  DEMO_PROFILES,
  INITIAL_JOBS_AND_INTERNSHIPS,
  INITIAL_APPLICATIONS,
  INITIAL_NOTIFICATIONS
} from './data/mockDataset';
import {
  UserProfile,
  JobRecord,
  JobApplication,
  NotificationItem,
  VoiceCommandIntent,
  ApplicationStatus
} from './types';
import { UserAuthService, AuthUser } from './services/userAuthService';
import confetti from 'canvas-confetti';

type AppRoute = 'landing' | 'signin' | 'signup' | 'onboarding' | 'app';

export function App() {
  // Authentication & Navigation State
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() => UserAuthService.getCurrentUser());
  const [isDemoMode, setIsDemoMode] = useState<boolean>(() => UserAuthService.isDemoMode());
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() => {
    const user = UserAuthService.getCurrentUser();
    if (!user) return 'landing';
    if (!user.hasCompletedOnboarding) return 'onboarding';
    return 'app';
  });

  // User Profile State (Scoped to authenticated user)
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const user = UserAuthService.getCurrentUser();
    if (user) {
      const stored = UserAuthService.getUserProfile(user.id);
      if (stored) return stored;
      if (UserAuthService.isDemoMode()) {
        const demoP = DEMO_PROFILES.find(p => p.profile.id === user.id) || DEMO_PROFILES[0];
        return demoP.profile;
      }
      return UserAuthService.createBlankUserProfile(user);
    }
    return DEMO_PROFILES[0].profile;
  });

  const [allOpportunities, setAllOpportunities] = useState<JobRecord[]>(INITIAL_JOBS_AND_INTERNSHIPS);
  const [applications, setApplications] = useState<JobApplication[]>(() => {
    const user = UserAuthService.getCurrentUser();
    if (user && !UserAuthService.isDemoMode()) {
      return UserAuthService.getUserApplications(user.id);
    }
    return INITIAL_APPLICATIONS;
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const user = UserAuthService.getCurrentUser();
    if (user && !UserAuthService.isDemoMode()) {
      const userNotifs = UserAuthService.getUserNotifications(user.id);
      if (userNotifs.length > 0) return userNotifs;
    }
    return INITIAL_NOTIFICATIONS;
  });

  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [isVoiceModalOpen, setIsVoiceModalOpen] = useState(false);
  const [isCopilotOpen, setIsCopilotOpen] = useState(false);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const [isHighContrast, setIsHighContrast] = useState(false);
  const [isLiveMode, setIsLiveMode] = useState(true);

  // Cross-view selection state
  const [selectedJobDetail, setSelectedJobDetail] = useState<JobRecord | null>(null);
  const [jobToCompare, setJobToCompare] = useState<JobRecord | null>(null);
  const [jobForResumeOptimization, setJobForResumeOptimization] = useState<JobRecord | null>(null);
  const [learningSelectedSkill, setLearningSelectedSkill] = useState<string>('Docker');

  // Derived collections
  const fullTimeJobs = allOpportunities.filter(item => item.type === 'job');
  const internships = allOpportunities.filter(item => item.type === 'internship');

  // Global Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Alt + V -> Voice Assistant
      if (e.altKey && (e.key === 'v' || e.key === 'V')) {
        e.preventDefault();
        setIsVoiceModalOpen(prev => !prev);
      }
      // Alt + K -> AI Copilot
      if (e.altKey && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        setIsCopilotOpen(prev => !prev);
      }
      // Alt + C -> High Contrast
      if (e.altKey && (e.key === 'c' || e.key === 'C')) {
        e.preventDefault();
        setIsHighContrast(prev => !prev);
      }
      // Alt + D -> Dashboard
      if (e.altKey && (e.key === 'd' || e.key === 'D')) {
        e.preventDefault();
        setActiveTab('dashboard');
      }
      // Alt + J -> Jobs
      if (e.altKey && (e.key === 'j' || e.key === 'J')) {
        e.preventDefault();
        setActiveTab('jobs');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Voice Command Intent Handler
  const handleExecuteVoiceCommand = useCallback((intent: VoiceCommandIntent) => {
    if (intent.targetTab) {
      setActiveTab(intent.targetTab);
    }
    if (intent.action === 'TOGGLE_CONTRAST') {
      setIsHighContrast(prev => !prev);
    }
  }, []);

  // Authentication Actions
  const handleAuthSuccess = (user: AuthUser, isNewRegistration: boolean) => {
    setCurrentUser(user);
    setIsDemoMode(false);

    if (isNewRegistration || !user.hasCompletedOnboarding) {
      const blankProfile = UserAuthService.createBlankUserProfile(user);
      setUserProfile(blankProfile);
      setCurrentRoute('onboarding');
    } else {
      const stored = UserAuthService.getUserProfile(user.id) || UserAuthService.createBlankUserProfile(user);
      setUserProfile(stored);
      setApplications(UserAuthService.getUserApplications(user.id));
      setCurrentRoute('app');
    }
  };

  const handleCompleteOnboarding = (finalProfile: UserProfile) => {
    setUserProfile(finalProfile);
    if (currentUser) {
      UserAuthService.saveUserProfile(currentUser.id, finalProfile);
      setCurrentUser({ ...currentUser, hasCompletedOnboarding: true });
    }
    setCurrentRoute('app');
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const handleLogout = () => {
    UserAuthService.logout();
    setCurrentUser(null);
    setIsDemoMode(false);
    setCurrentRoute('landing');
  };

  const handleLaunchDemoSandbox = (personaId?: string) => {
    const { user, profile } = UserAuthService.activateDemoMode(personaId);
    setCurrentUser(user);
    setUserProfile(profile);
    setIsDemoMode(true);
    setApplications(INITIAL_APPLICATIONS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setCurrentRoute('app');
  };

  // Job Actions (Scoped to user session)
  const handleSaveJob = (job: JobRecord) => {
    setAllOpportunities(prev =>
      prev.map(j => (j.id === job.id ? { ...j, isSaved: !j.isSaved } : j))
    );
  };

  const handleApplyJob = (job: JobRecord) => {
    const exists = applications.some(a => a.jobId === job.id);
    if (!exists) {
      const newApp: JobApplication = {
        id: `app_${Date.now()}`,
        jobId: job.id,
        jobTitle: job.title,
        company: job.company,
        status: 'Applied',
        appliedDate: new Date().toISOString().split('T')[0],
        salaryOffered: job.type === 'job' ? `₹${job.salaryMinLpa}-${job.salaryMaxLpa} LPA` : `₹${job.stipendMonthlyInr}/mo`,
        notes: `Applied via ${job.source}`
      };
      const updatedApps = [newApp, ...applications];
      setApplications(updatedApps);
      if (currentUser && !isDemoMode) {
        UserAuthService.saveUserApplications(currentUser.id, updatedApps);
      }
      confetti({
        particleCount: 60,
        spread: 50,
        origin: { y: 0.8 }
      });
    }
    setSelectedJobDetail(null);
    setActiveTab('applications');
  };

  const handleCompareJob = (job: JobRecord) => {
    setJobToCompare(job);
    setActiveTab('salary-happiness');
  };

  const handleOptimizeResumeForJob = (job: JobRecord) => {
    setJobForResumeOptimization(job);
    setActiveTab('resume');
  };

  const handleUpdateApplicationStatus = (appId: string, status: ApplicationStatus) => {
    const updated = applications.map(a => (a.id === appId ? { ...a, status } : a));
    setApplications(updated);
    if (currentUser && !isDemoMode) {
      UserAuthService.saveUserApplications(currentUser.id, updated);
    }
  };

  const handleAddApplication = (newApp: JobApplication) => {
    const updated = [newApp, ...applications];
    setApplications(updated);
    if (currentUser && !isDemoMode) {
      UserAuthService.saveUserApplications(currentUser.id, updated);
    }
  };

  const handleDeleteApplication = (appId: string) => {
    const updated = applications.filter(a => a.id !== appId);
    setApplications(updated);
    if (currentUser && !isDemoMode) {
      UserAuthService.saveUserApplications(currentUser.id, updated);
    }
  };

  const handleMarkNotificationRead = (notifId: string) => {
    const updated = notifications.map(n => (n.id === notifId ? { ...n, read: true } : n));
    setNotifications(updated);
    if (currentUser && !isDemoMode) {
      UserAuthService.saveUserNotifications(currentUser.id, updated);
    }
  };

  const handleUpdateUserXp = (amount: number, reason: string) => {
    const newXp = (userProfile.gamification?.xp || 100) + amount;
    const updatedProfile: UserProfile = {
      ...userProfile,
      gamification: {
        ...userProfile.gamification,
        xp: newXp,
        recentActivities: [
          {
            id: `act_${Date.now()}`,
            title: reason,
            xpGained: amount,
            timestamp: 'Just now',
            icon: 'Sparkles'
          },
          ...(userProfile.gamification?.recentActivities || []).slice(0, 4)
        ]
      }
    };
    setUserProfile(updatedProfile);
    if (currentUser && !isDemoMode) {
      UserAuthService.saveUserProfile(currentUser.id, updatedProfile);
    }
    confetti({
      particleCount: 30,
      spread: 40,
      origin: { y: 0.9 }
    });
  };

  // ROUTE 1: LANDING PAGE
  if (currentRoute === 'landing') {
    return (
      <LandingPageView
        onGetStarted={() => setCurrentRoute('signup')}
        onSignIn={() => setCurrentRoute('signin')}
        onExploreDemo={() => handleLaunchDemoSandbox()}
        isHighContrast={isHighContrast}
      />
    );
  }

  // ROUTE 2: AUTH VIEW (Sign In / Sign Up)
  if (currentRoute === 'signin' || currentRoute === 'signup') {
    return (
      <AuthView
        initialMode={currentRoute}
        onAuthSuccess={handleAuthSuccess}
        onExploreDemo={() => handleLaunchDemoSandbox()}
        onBackToLanding={() => setCurrentRoute('landing')}
        isHighContrast={isHighContrast}
      />
    );
  }

  // ROUTE 3: ONBOARDING WIZARD (Resume Ingestion -> AI Parsing -> Profile Review -> Launch)
  if (currentRoute === 'onboarding' && currentUser) {
    return (
      <OnboardingWizardView
        authUser={currentUser}
        onCompleteOnboarding={handleCompleteOnboarding}
        isHighContrast={isHighContrast}
      />
    );
  }

  // ROUTE 4: AUTHENTICATED CAREER DASHBOARD WORKSPACE
  return (
    <div
      id="app-root-container"
      className={`min-h-screen flex flex-col transition-colors ${
        isHighContrast
          ? 'bg-black text-yellow-300'
          : 'bg-slate-950 text-slate-100 selection:bg-indigo-500 selection:text-white'
      }`}
    >
      {/* Global Navigation Header */}
      <Navbar
        userProfile={userProfile}
        onSelectProfile={p => {
          setUserProfile(p);
          if (currentUser) {
            UserAuthService.saveUserProfile(currentUser.id, p);
          }
        }}
        onOpenOnboarding={() => setIsOnboardingOpen(true)}
        onOpenVoiceAssistant={() => setIsVoiceModalOpen(true)}
        onOpenCareerCopilot={() => setIsCopilotOpen(true)}
        isLiveMode={isLiveMode}
        onToggleLiveMode={() => setIsLiveMode(!isLiveMode)}
        isHighContrast={isHighContrast}
        onToggleHighContrast={() => setIsHighContrast(!isHighContrast)}
        notifications={notifications}
        onMarkNotificationRead={handleMarkNotificationRead}
        onNavigateTab={setActiveTab}
        activeTab={activeTab}
        isDemoMode={isDemoMode}
        onLogout={handleLogout}
      />

      {/* Main Workspace Body: Sidebar + Dynamic View Container */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        {/* Desktop Sidebar */}
        <Sidebar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          isHighContrast={isHighContrast}
          jobsCount={fullTimeJobs.length}
          internshipsCount={internships.length}
          appsCount={applications.length}
        />

        {/* View Main Content Area */}
        <main id="main-view-content" className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto max-w-5xl">
          {activeTab === 'dashboard' && (
            <DashboardView
              userProfile={userProfile}
              jobs={fullTimeJobs}
              internships={internships}
              applications={applications}
              onNavigateTab={setActiveTab}
              onSelectJob={job => setSelectedJobDetail(job)}
              onOpenVoice={() => setIsVoiceModalOpen(true)}
              isHighContrast={isHighContrast}
            />
          )}

          {activeTab === 'jobs' && (
            <JobDiscoveryView
              jobs={fullTimeJobs}
              internships={internships}
              userProfile={userProfile}
              applications={applications}
              onSaveJob={handleSaveJob}
              onApplyJob={handleApplyJob}
              onOptimizeResumeForJob={handleOptimizeResumeForJob}
              onCompareJob={handleCompareJob}
              selectedJobDetail={selectedJobDetail}
              onSelectJobDetail={setSelectedJobDetail}
              initialTypeFilter="job"
              isHighContrast={isHighContrast}
            />
          )}

          {activeTab === 'internships' && (
            <JobDiscoveryView
              jobs={fullTimeJobs}
              internships={internships}
              userProfile={userProfile}
              applications={applications}
              onSaveJob={handleSaveJob}
              onApplyJob={handleApplyJob}
              onOptimizeResumeForJob={handleOptimizeResumeForJob}
              onCompareJob={handleCompareJob}
              selectedJobDetail={selectedJobDetail}
              onSelectJobDetail={setSelectedJobDetail}
              initialTypeFilter="internship"
              isHighContrast={isHighContrast}
            />
          )}

          {activeTab === 'skillgap' && (
            <SkillGapView
              userProfile={userProfile}
              jobs={fullTimeJobs}
              onNavigateTab={setActiveTab}
              onSelectLearningSkill={skill => {
                setLearningSelectedSkill(skill);
                setActiveTab('learning');
              }}
              isHighContrast={isHighContrast}
            />
          )}

          {activeTab === 'learning' && (
            <LearningPathView
              userProfile={userProfile}
              onUpdateUserXp={handleUpdateUserXp}
              selectedSkill={learningSelectedSkill}
              isHighContrast={isHighContrast}
            />
          )}

          {activeTab === 'salary-happiness' && (
            <SalaryHappinessView
              userProfile={userProfile}
              jobs={fullTimeJobs}
              initialJobToCompare={jobToCompare}
              isHighContrast={isHighContrast}
            />
          )}

          {activeTab === 'career-path' && (
            <CareerPathView
              userProfile={userProfile}
              isHighContrast={isHighContrast}
            />
          )}

          {activeTab === 'interview' && (
            <InterviewSimulatorView
              userProfile={userProfile}
              onUpdateUserXp={handleUpdateUserXp}
              isHighContrast={isHighContrast}
            />
          )}

          {activeTab === 'resume' && (
            <ResumeBuilderView
              userProfile={userProfile}
              onUpdateUserProfile={updated => {
                setUserProfile(updated);
                if (currentUser && !isDemoMode) {
                  UserAuthService.saveUserProfile(currentUser.id, updated);
                }
              }}
              onOpenUploadResume={() => setCurrentRoute('onboarding')}
              jobs={fullTimeJobs}
              targetJobForOptimization={jobForResumeOptimization}
              isHighContrast={isHighContrast}
            />
          )}

          {activeTab === 'mentors' && (
            <MentorMatchingView
              userProfile={userProfile}
              isHighContrast={isHighContrast}
            />
          )}

          {activeTab === 'applications' && (
            <ApplicationTrackerView
              applications={applications}
              onUpdateApplicationStatus={handleUpdateApplicationStatus}
              onAddApplication={handleAddApplication}
              onDeleteApplication={handleDeleteApplication}
              isHighContrast={isHighContrast}
            />
          )}

          {activeTab === 'market' && (
            <MarketIntelligenceView
              isHighContrast={isHighContrast}
            />
          )}

          {activeTab === 'system-db' && (
            <DatabaseSystemView
              isHighContrast={isHighContrast}
            />
          )}
        </main>
      </div>

      {/* Voice Assistant HUD Modal */}
      <VoiceAssistantModal
        isOpen={isVoiceModalOpen}
        onClose={() => setIsVoiceModalOpen(false)}
        onExecuteCommand={handleExecuteVoiceCommand}
        isHighContrast={isHighContrast}
      />

      {/* AI Career Copilot Persistent Drawer */}
      <AICareerCopilotDrawer
        isOpen={isCopilotOpen}
        onClose={() => setIsCopilotOpen(false)}
        userProfile={userProfile}
        currentTab={activeTab}
        onNavigateTab={tabId => {
          setActiveTab(tabId);
          setIsCopilotOpen(false);
        }}
        isHighContrast={isHighContrast}
      />

      {/* Onboarding & Resume Parser Wizard Modal (Accessible from inside dashboard) */}
      <OnboardingModal
        isOpen={isOnboardingOpen}
        onClose={() => setIsOnboardingOpen(false)}
        currentProfile={userProfile}
        onSaveProfile={p => {
          setUserProfile(p);
          if (currentUser && !isDemoMode) {
            UserAuthService.saveUserProfile(currentUser.id, p);
          }
        }}
        isHighContrast={isHighContrast}
      />
    </div>
  );
}

export default App;
