export type WorkMode = 'Remote' | 'Hybrid' | 'On-site';
export type JobType = 'job' | 'internship';
export type ExperienceLevel = 'Internship' | 'Entry-Level (0-2 yrs)' | 'Mid-Level (2-5 yrs)' | 'Senior (5+ yrs)';
export type ApplicationStatus = 'Saved' | 'Applied' | 'Assessment' | 'Interview' | 'Offer' | 'Rejected';
export type InterviewMode = 'technical' | 'hr' | 'behavioral' | 'role_specific';

export interface EducationItem {
  id: string;
  degree: string;
  fieldOfStudy: string;
  institution: string;
  graduationYear: number;
  gradeGpa?: string;
}

export interface ExperienceItem {
  id: string;
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  description: string;
  technologies: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  link?: string;
  achievements?: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialUrl?: string;
}

export interface UserPreferences {
  preferredRoles: string[];
  preferredLocations: string[];
  workMode: WorkMode[];
  expectedSalaryMinLpa: number;
  expectedSalaryMaxLpa: number;
  workLifeBalanceImportance: number; // 1-10
  careerGrowthImportance: number; // 1-10
  targetIndustries: string[];
  primaryCareerGoal: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatarUrl?: string;
  headline: string;
  bio: string;
  education: EducationItem[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
  technicalSkills: { name: string; proficiency: number; category: string }[]; // 0-100
  softSkills: string[];
  preferences: UserPreferences;
  resumeText?: string;
  resumeAtsScore?: number;
  careerReadinessScore: number;
  gamification: GamificationProfile;
}

export interface JobRecord {
  id: string;
  title: string;
  company: string;
  companyLogo?: string;
  location: string;
  workMode: WorkMode;
  type: JobType;
  department: string;
  experienceLevel: ExperienceLevel;
  experienceYearsRequired: number;
  salaryMinLpa?: number;
  salaryMaxLpa?: number;
  stipendMonthlyInr?: number;
  normalizedAnnualSalaryLpa: number;
  requiredSkills: string[];
  preferredSkills: string[];
  canonicalTags: string[];
  description: string;
  responsibilities: string[];
  qualifications: string[];
  benefits: string[];
  source: 'LinkedIn' | 'Indeed' | 'Naukri' | 'Wellfound' | 'GitHub Jobs' | 'Company Portal' | 'Internshala';
  sourceUrl: string;
  postedDate: string;
  deadline?: string;
  happinessScore: number; // 1-10 predicted satisfaction
  happinessBreakdown: {
    workLifeBalance: number;
    compensationFairness: number;
    growthPotential: number;
    cultureAndStability: number;
    flexibilityAndCommute: number;
  };
  matchScore?: number; // 0-100 calculated
  matchExplanation?: {
    overallPercentage: number;
    matchingSkills: string[];
    missingSkills: string[];
    preferenceFitReasons: string[];
    cautions?: string[];
  };
  isSaved?: boolean;
  applicationStatus?: ApplicationStatus;
  duplicateHash?: string;
}

export interface SkillGapItem {
  skillName: string;
  category: string;
  currentProficiency: number; // 0-100
  requiredProficiency: number; // 0-100
  priority: 'High' | 'Medium' | 'Low';
  importanceScore: number; // 0-100
  estimatedLearningHours: number;
  marketDemandPercentage: number; // e.g. 78% of target jobs require this
  recommendedAction: string;
}

export interface SkillGapAnalysis {
  targetRole: string;
  matchScore: number;
  totalSkillsEvaluated: number;
  existingSkills: string[];
  missingSkills: string[];
  skillPriorities: SkillGapItem[];
  summary: string;
}

export interface LearningModule {
  id: string;
  title: string;
  description: string;
  durationHours: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  topics: string[];
  practiceProject: {
    title: string;
    description: string;
    deliverable: string;
  };
  resources: {
    title: string;
    type: 'Course' | 'Documentation' | 'Video' | 'Interactive Sandbox' | 'GitHub Repo';
    url: string;
    isFree: boolean;
    provider: string;
  }[];
  completed: boolean;
}

export interface LearningPath {
  id: string;
  skillName: string;
  targetRole: string;
  whyItMatters: string;
  jobDemandContext: string;
  estimatedTotalHours: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  modules: LearningModule[];
  xpReward: number;
}

export interface Mentor {
  id: string;
  name: string;
  role: string;
  company: string;
  avatarUrl: string;
  experienceYears: number;
  industry: string;
  expertiseSkills: string[];
  bio: string;
  rating: number;
  reviewsCount: number;
  availableDays: string[];
  sessionSlots: string[];
  hourlyRate: string; // e.g. "Free (Community)" or "₹1,500/hr"
  linkedInUrl?: string;
  matchScore?: number;
  matchReason?: string;
  topTopics: string[];
}

export interface SalaryPredictionFactor {
  name: string;
  impactType: 'positive' | 'negative' | 'neutral';
  impactPercentage: number;
  description: string;
}

export interface SalaryPredictionResult {
  predictedSalaryLpa: number;
  rangeMinLpa: number;
  rangeMaxLpa: number;
  confidenceScore: number;
  marketPercentile: number; // e.g. 75th percentile
  factors: SalaryPredictionFactor[];
  locationComparison: {
    location: string;
    medianSalaryLpa: number;
    costOfLivingIndex: number;
  }[];
  experienceSalaryCurve: {
    experienceYears: number;
    predictedLpa: number;
  }[];
  disclaimer: string;
}

export interface JobSatisfactionAnalysis {
  jobId: string;
  overallSatisfactionScore: number; // 1-10
  breakdown: {
    workLifeBalance: number;
    compensationFairness: number;
    growthPotential: number;
    cultureAndStability: number;
    commuteFlexibility: number;
  };
  keyAdvantages: string[];
  potentialTradeoffs: string[];
  aiAdvisorVerdict: string;
}

export interface CareerPathStage {
  stageNumber: number;
  roleTitle: string;
  experienceRequired: string;
  averageSalaryLpa: string;
  description: string;
  coreSkillsNeeded: string[];
  userCurrentSkillMatch: number; // 0-100%
  recommendedCertifications: string[];
  keyMilestoneProjects: string[];
}

export interface CareerRoadmap {
  targetCareerTrack: string;
  estimatedYearsToPinnacle: number;
  stages: CareerPathStage[];
  alternativeBranches: {
    branchTitle: string;
    transitionEase: 'Easy' | 'Moderate' | 'Challenging';
    pivotSkillsNeeded: string[];
  }[];
}

export interface InterviewQuestion {
  id: string;
  question: string;
  category?: 'Technical' | 'System Architecture' | 'Behavioral' | 'Coding' | 'Situational' | string;
  difficulty?: 'Easy' | 'Medium' | 'Hard' | string;
  expectedKeyConcepts?: string[];
  sampleStrongAnswer?: string;
  hints?: string[];
  mode?: string;
  idealAnswerKeyPoints?: string[];
  targetSkills?: string[];
}

export interface InterviewEvaluationAnswer {
  questionId: string;
  questionText: string;
  userAnswerTranscript: string;
  technicalScore: number; // 0-100
  communicationScore: number; // 0-100
  confidenceScore: number; // 0-100
  overallScore: number; // 0-100
  strengths: string[];
  missingKeyConcepts: string[];
  improvementSuggestions: string[];
  followUpQuestion?: string;
}

export interface InterviewSessionReport {
  sessionId: string;
  mode: InterviewMode;
  targetRole: string;
  completedAt: string;
  overallScore: number;
  technicalAccuracyScore: number;
  communicationClarityScore: number;
  confidenceIndicatorScore: number;
  evaluatedAnswers: InterviewEvaluationAnswer[];
  keyStrengths: string[];
  criticalImprovementAreas: string[];
  recommendedPreparationTopics: string[];
}

export interface ApplicationTrackerItem {
  id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  location?: string;
  workMode?: WorkMode;
  salaryMinLpa?: number;
  salaryMaxLpa?: number;
  salaryOffered?: string;
  type?: JobType;
  appliedDate: string;
  status: ApplicationStatus;
  interviewDate?: string;
  followUpDate?: string;
  notes?: string;
  sourceUrl?: string;
  contactPerson?: string;
}

export interface MarketTrendsData {
  mostDemandedSkills: { skill: string; demandIndex: number; growthYoy: number; avgSalaryLpa: number; category: string }[];
  fastestGrowingRoles: { role: string; openingsCount: number; growthPercent: number; avgExperienceYears: number }[];
  hiringLocations: { city: string; jobCount: number; averageLpa: number; remoteFriendlyRatio: number }[];
  workModeDistribution: { name: string; value: number; percentage: number }[];
  salaryDistributionBands: { band: string; jobsCount: number; internshipsCount: number }[];
  internshipStipendAverages: { domain: string; avgMonthlyInr: number; maxMonthlyInr: number }[];
}

export interface BadgeItem {
  id: string;
  title: string;
  icon: string;
  description: string;
  category: 'Skill' | 'Interview' | 'Resume' | 'Streak' | 'Explorer';
  isUnlocked: boolean;
  unlockedAt?: string;
  xpValue: number;
}

export interface GamificationProfile {
  xp: number;
  level: number;
  currentLevelXp: number;
  nextLevelXp: number;
  streakDays: number;
  weeklyGoalCompletedHours: number;
  weeklyGoalTargetHours: number;
  badges: BadgeItem[];
  recentActivities: {
    id: string;
    title: string;
    xpGained: number;
    timestamp: string;
    icon: string;
  }[];
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'job_alert' | 'deadline' | 'skill_shift' | 'learning' | 'interview' | 'mentor' | 'milestone';
  read: boolean;
  timestamp: string;
  linkTab?: string;
  metaData?: Record<string, any>;
}

export interface VoiceCommandIntent {
  action: 'NAVIGATE' | 'SEARCH_JOBS' | 'FILTER_SALARY' | 'SKILL_GAP' | 'LEARNING' | 'COMPARE' | 'START_INTERVIEW' | 'READ_NOTIFICATIONS' | 'READ_READINESS' | 'TOGGLE_CONTRAST' | 'HELP' | 'UNKNOWN';
  targetTab?: string;
  parameters?: Record<string, any>;
  speechFeedback: string;
}

// Aliases for compatibility
export type JobApplication = ApplicationTrackerItem;
export type MentorProfile = Mentor;
export type InterviewQuestionItem = InterviewQuestion;

// ==========================================
// AI Resume Builder & ATS Optimizer Types
// ==========================================

export type ResumeTemplateId = 'ats_classic' | 'modern_professional' | 'minimal' | 'executive';

export interface StructuredResumeEducation {
  id?: string;
  degree: string;
  fieldOfStudy: string;
  institution: string;
  graduationYear: number | string;
  gradeGpa?: string;
}

export interface StructuredResumeExperience {
  id?: string;
  title: string;
  company: string;
  location?: string;
  startDate: string;
  endDate: string;
  isCurrent?: boolean;
  bulletPoints: string[];
}

export interface StructuredResumeProject {
  id?: string;
  title: string;
  description?: string;
  technologies: string[];
  bulletPoints: string[];
  link?: string;
}

export interface StructuredResumeCertification {
  id?: string;
  title: string;
  issuer: string;
  issueDate: string;
}

export interface StructuredResumeData {
  name: string;
  headline: string;
  email: string;
  phone: string;
  location: string;
  websiteOrGithub?: string;
  linkedin?: string;
  summary: string;
  education: StructuredResumeEducation[];
  skills: string[];
  experience: StructuredResumeExperience[];
  projects: StructuredResumeProject[];
  certifications: StructuredResumeCertification[];
  achievements: string[];
}

export interface AtsScoreBreakdown {
  overallScore: number;
  keywordMatchPercent: number;
  skillsMatchPercent: number;
  experienceMatchPercent: number;
  formattingScore: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  missingSkillsRecommendedToLearn: string[];
  scoreImprovementBreakdown?: {
    keywordRelevance: string;
    skillsAlignment: string;
    summaryRelevance: string;
    structureAndMetrics: string;
  };
  topImprovements?: string[];
}

export interface ResumeOptimizationResult {
  atsScoreBefore: number;
  atsScoreAfter: number;
  summary: string;
  optimizedSummary: string;
  matchedKeywords: string[];
  missingKeywords: string[];
  missingSkillsRecommendedToLearn: string[];
  optimizedSkills: string[];
  optimizedExperience: StructuredResumeExperience[];
  optimizedProjects: StructuredResumeProject[];
  suggestions: string[];
  scoreImprovementBreakdown: {
    keywordRelevance: string;
    skillsAlignment: string;
    summaryRelevance: string;
    structureAndMetrics: string;
  };
  topImprovements: string[];
  engine?: string;
}

export interface SavedResumeVersion {
  id: string;
  userId: string;
  versionName: string;
  targetRole: string;
  targetCompany?: string;
  targetJobId?: string;
  templateId: ResumeTemplateId;
  atsScoreBefore: number;
  atsScoreAfter: number;
  createdAt: string;
  resumeData: StructuredResumeData;
  optimizationResult?: ResumeOptimizationResult;
}

