import { UserProfile, JobApplication, NotificationItem, SavedResumeVersion } from '../types';
import { DEFAULT_USER_PROFILE, DEMO_PROFILES, INITIAL_APPLICATIONS, INITIAL_NOTIFICATIONS } from '../data/mockDataset';
import { CareerAiEngine } from './aiServices';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  passwordHash?: string;
  hasCompletedOnboarding: boolean;
  isDemoAccount?: boolean;
  createdAt: string;
  lastLoginAt: string;
}

const STORAGE_KEY_AUTH_TOKEN = 'careeros_auth_token';
const STORAGE_KEY_USERS = 'careeros_users_v2';
const STORAGE_KEY_IS_DEMO = 'careeros_is_demo_mode';

/**
 * Calculates a dynamic, realistic Career Readiness Score (0-100)
 * derived entirely from the user's actual skills, projects, experience, and certifications.
 */
export function calculateDynamicCareerReadiness(profile: Partial<UserProfile>): number {
  let score = 30; // base potential

  // Skills contribution (up to 30 pts)
  const skillsCount = profile.technicalSkills?.length || 0;
  score += Math.min(30, skillsCount * 3.5);

  // Average proficiency boost (up to 15 pts)
  if (profile.technicalSkills && profile.technicalSkills.length > 0) {
    const avgProf = profile.technicalSkills.reduce((acc, s) => acc + s.proficiency, 0) / profile.technicalSkills.length;
    score += (avgProf / 100) * 15;
  }

  // Projects contribution (up to 15 pts)
  const projectsCount = profile.projects?.length || 0;
  score += Math.min(15, projectsCount * 7.5);

  // Experience contribution (up to 15 pts)
  const expCount = profile.experience?.length || 0;
  score += Math.min(15, expCount * 7.5);

  // Certifications contribution (up to 10 pts)
  const certsCount = profile.certifications?.length || 0;
  score += Math.min(10, certsCount * 5);

  return Math.min(99, Math.max(35, Math.round(score)));
}

export class UserAuthService {
  /**
   * Retrieves all registered users from persistent storage
   */
  static getAllUsers(): AuthUser[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_USERS);
      if (raw) {
        return JSON.parse(raw);
      }
    } catch (e) {
      console.warn('Failed to parse users database:', e);
    }
    return [];
  }

  private static saveUsers(users: AuthUser[]): void {
    try {
      localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(users));
    } catch (e) {
      console.warn('Failed to save users database:', e);
    }
  }

  /**
   * Register a brand new real user account
   */
  static register(name: string, email: string, password?: string): { user?: AuthUser; error?: string } {
    const cleanEmail = email.trim().toLowerCase();
    const cleanName = name.trim();

    if (!cleanName) return { error: 'Full name is required.' };
    if (!cleanEmail || !cleanEmail.includes('@')) return { error: 'A valid email address is required.' };

    const users = this.getAllUsers();
    const existing = users.find(u => u.email.toLowerCase() === cleanEmail);
    if (existing) {
      return { error: 'An account with this email address already exists. Please sign in.' };
    }

    const newUser: AuthUser = {
      id: `usr_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      name: cleanName,
      email: cleanEmail,
      hasCompletedOnboarding: false,
      isDemoAccount: false,
      createdAt: new Date().toISOString(),
      lastLoginAt: new Date().toISOString()
    };

    users.push(newUser);
    this.saveUsers(users);

    // Set active session
    localStorage.setItem(STORAGE_KEY_AUTH_TOKEN, newUser.id);
    localStorage.removeItem(STORAGE_KEY_IS_DEMO);

    return { user: newUser };
  }

  /**
   * Sign in an existing user
   */
  static login(email: string, password?: string): { user?: AuthUser; error?: string } {
    const cleanEmail = email.trim().toLowerCase();
    const users = this.getAllUsers();
    const user = users.find(u => u.email.toLowerCase() === cleanEmail);

    if (!user) {
      return { error: 'No account found with this email. Please check your credentials or create an account.' };
    }

    user.lastLoginAt = new Date().toISOString();
    this.saveUsers(users);

    localStorage.setItem(STORAGE_KEY_AUTH_TOKEN, user.id);
    localStorage.removeItem(STORAGE_KEY_IS_DEMO);

    return { user };
  }

  /**
   * Get the currently authenticated user
   */
  static getCurrentUser(): AuthUser | null {
    const activeId = localStorage.getItem(STORAGE_KEY_AUTH_TOKEN);
    if (!activeId) return null;

    const isDemo = localStorage.getItem(STORAGE_KEY_IS_DEMO) === 'true';
    if (isDemo) {
      const demoPersona = DEMO_PROFILES.find(p => p.profile.id === activeId) || DEMO_PROFILES[0];
      return {
        id: demoPersona.profile.id,
        name: demoPersona.profile.name,
        email: demoPersona.profile.email,
        hasCompletedOnboarding: true,
        isDemoAccount: true,
        createdAt: new Date().toISOString(),
        lastLoginAt: new Date().toISOString()
      };
    }

    const users = this.getAllUsers();
    return users.find(u => u.id === activeId) || null;
  }

  /**
   * Get the UserProfile specifically for the current authenticated user_id
   */
  static getUserProfile(userId: string): UserProfile | null {
    try {
      const raw = localStorage.getItem(`careeros_profile_${userId}`);
      if (raw) {
        return JSON.parse(raw);
      }
    } catch (e) {
      console.warn('Failed to load user profile:', e);
    }
    return null;
  }

  /**
   * Save / update a user's personal profile (scoped by user_id)
   */
  static saveUserProfile(userId: string, profile: UserProfile): void {
    try {
      localStorage.setItem(`careeros_profile_${userId}`, JSON.stringify(profile));
      
      // Update onboarding status
      const users = this.getAllUsers();
      const u = users.find(user => user.id === userId);
      if (u) {
        u.hasCompletedOnboarding = true;
        this.saveUsers(users);
      }
    } catch (e) {
      console.warn('Failed to persist user profile:', e);
    }
  }

  /**
   * Get user's personal job applications
   */
  static getUserApplications(userId: string): JobApplication[] {
    try {
      const raw = localStorage.getItem(`careeros_applications_${userId}`);
      if (raw) {
        return JSON.parse(raw);
      }
    } catch (e) {
      console.warn('Failed to load user applications:', e);
    }
    return [];
  }

  /**
   * Save user's personal job applications
   */
  static saveUserApplications(userId: string, apps: JobApplication[]): void {
    try {
      localStorage.setItem(`careeros_applications_${userId}`, JSON.stringify(apps));
    } catch (e) {
      console.warn('Failed to persist user applications:', e);
    }
  }

  /**
   * Get user's personal notifications
   */
  static getUserNotifications(userId: string): NotificationItem[] {
    try {
      const raw = localStorage.getItem(`careeros_notifs_${userId}`);
      if (raw) {
        return JSON.parse(raw);
      }
    } catch (e) {
      console.warn('Failed to load user notifications:', e);
    }
    return [];
  }

  /**
   * Save user's personal notifications
   */
  static saveUserNotifications(userId: string, notifs: NotificationItem[]): void {
    try {
      localStorage.setItem(`careeros_notifs_${userId}`, JSON.stringify(notifs));
    } catch (e) {
      console.warn('Failed to persist user notifications:', e);
    }
  }

  /**
   * Sign out the active user session
   */
  static logout(): void {
    localStorage.removeItem(STORAGE_KEY_AUTH_TOKEN);
    localStorage.removeItem(STORAGE_KEY_IS_DEMO);
  }

  /**
   * Developer / Sandbox Demo Mode
   * Activates a demo persona purely for testing & preview evaluation
   */
  static activateDemoMode(personaId = 'usr_001'): { user: AuthUser; profile: UserProfile } {
    const persona = DEMO_PROFILES.find(p => p.profile.id === personaId) || DEMO_PROFILES[0];
    localStorage.setItem(STORAGE_KEY_AUTH_TOKEN, persona.profile.id);
    localStorage.setItem(STORAGE_KEY_IS_DEMO, 'true');

    const authUser: AuthUser = {
      id: persona.profile.id,
      name: persona.profile.name,
      email: persona.profile.email,
      hasCompletedOnboarding: true,
      isDemoAccount: true,
      createdAt: new Date().toISOString(),
      lastLoginAt: new Date().toISOString()
    };

    return { user: authUser, profile: persona.profile };
  }

  static isDemoMode(): boolean {
    return localStorage.getItem(STORAGE_KEY_IS_DEMO) === 'true';
  }

  /**
   * Get user's saved resume versions
   */
  static getUserResumeVersions(userId: string): SavedResumeVersion[] {
    try {
      const raw = localStorage.getItem(`careeros_resume_versions_${userId}`);
      if (raw) {
        return JSON.parse(raw);
      }
    } catch (e) {
      console.warn('Failed to load resume versions:', e);
    }
    return [];
  }

  /**
   * Save user's resume versions
   */
  static saveUserResumeVersions(userId: string, versions: SavedResumeVersion[]): void {
    try {
      localStorage.setItem(`careeros_resume_versions_${userId}`, JSON.stringify(versions));
    } catch (e) {
      console.warn('Failed to persist resume versions:', e);
    }
  }

  /**
   * Add a new saved resume version
   */
  static addUserResumeVersion(userId: string, version: SavedResumeVersion): SavedResumeVersion[] {
    const versions = this.getUserResumeVersions(userId);
    const existingIdx = versions.findIndex(v => v.id === version.id);
    let updated: SavedResumeVersion[];
    if (existingIdx >= 0) {
      updated = [...versions];
      updated[existingIdx] = version;
    } else {
      updated = [version, ...versions];
    }
    this.saveUserResumeVersions(userId, updated);
    return updated;
  }

  /**
   * Delete a saved resume version
   */
  static deleteUserResumeVersion(userId: string, versionId: string): SavedResumeVersion[] {
    const versions = this.getUserResumeVersions(userId);
    const updated = versions.filter(v => v.id !== versionId);
    this.saveUserResumeVersions(userId, updated);
    return updated;
  }

  /**
   * Creates an initial empty profile blueprint for a newly registered user
   */
  static createBlankUserProfile(user: AuthUser): UserProfile {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: '',
      avatarUrl: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(user.name)}&backgroundColor=4f46e5,06b6d4,10b981`,
      headline: 'Aspiring Software & AI Professional',
      bio: '',
      education: [],
      experience: [],
      projects: [],
      certifications: [],
      technicalSkills: [],
      softSkills: ['Problem Solving', 'Team Collaboration', 'Communication'],
      preferences: {
        preferredRoles: ['Software Engineer', 'Full Stack Developer', 'AI Engineer'],
        preferredLocations: ['Bangalore', 'Remote', 'Hyderabad'],
        workMode: ['Remote', 'Hybrid'],
        expectedSalaryMinLpa: 10,
        expectedSalaryMaxLpa: 22,
        workLifeBalanceImportance: 8,
        careerGrowthImportance: 9,
        targetIndustries: ['Technology', 'FinTech', 'AI & Machine Learning'],
        primaryCareerGoal: 'Accelerate career growth at a high-impact engineering organization.'
      },
      careerReadinessScore: 40,
      gamification: {
        xp: 150,
        level: 1,
        currentLevelXp: 150,
        nextLevelXp: 500,
        streakDays: 1,
        weeklyGoalCompletedHours: 0,
        weeklyGoalTargetHours: 8,
        badges: [
          {
            id: 'badge_welcome',
            title: 'CareerOS Pioneer',
            icon: 'Sparkles',
            description: 'Created your verified CareerOS Intelligence account',
            category: 'Explorer',
            isUnlocked: true,
            unlockedAt: 'Today',
            xpValue: 100
          }
        ],
        recentActivities: [
          {
            id: 'act_1',
            title: 'Joined CareerOS & created verified profile',
            xpGained: 150,
            timestamp: 'Just now',
            icon: 'Sparkles'
          }
        ]
      }
    };
  }
}
