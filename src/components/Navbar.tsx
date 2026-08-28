import React, { useState } from 'react';
import {
  Sparkles,
  Flame,
  Mic,
  Bell,
  Sun,
  Moon,
  ChevronDown,
  Database,
  User,
  CheckCircle2,
  Briefcase,
  Layers,
  ArrowRight,
  LogOut,
  Sliders,
  Shield,
  FileText
} from 'lucide-react';
import { UserProfile, NotificationItem } from '../types';
import { DEMO_PROFILES } from '../data/mockDataset';

interface NavbarProps {
  userProfile: UserProfile;
  onSelectProfile: (profile: UserProfile) => void;
  onOpenOnboarding: () => void;
  onOpenVoiceAssistant: () => void;
  onOpenCareerCopilot: () => void;
  isLiveMode: boolean;
  onToggleLiveMode: () => void;
  isHighContrast: boolean;
  onToggleHighContrast: () => void;
  notifications: NotificationItem[];
  onMarkNotificationRead: (id: string) => void;
  onNavigateTab: (tab: string) => void;
  activeTab: string;
  isDemoMode: boolean;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  userProfile,
  onSelectProfile,
  onOpenOnboarding,
  onOpenVoiceAssistant,
  onOpenCareerCopilot,
  isLiveMode,
  onToggleLiveMode,
  isHighContrast,
  onToggleHighContrast,
  notifications,
  onMarkNotificationRead,
  onNavigateTab,
  isDemoMode,
  onLogout
}) => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifMenu, setShowNotifMenu] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header
      id="main-app-header"
      className={`sticky top-0 z-40 w-full border-b transition-colors ${
        isHighContrast
          ? 'bg-black border-yellow-400 text-yellow-300'
          : 'bg-slate-900/95 backdrop-blur-md border-slate-800 text-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Left: Brand Identity */}
        <div className="flex items-center space-x-3">
          <button
            id="brand-home-btn"
            onClick={() => onNavigateTab('dashboard')}
            className="flex items-center space-x-2.5 text-left focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded-lg p-1"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/20 text-white font-bold text-lg">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-lg tracking-tight text-white">CareerOS</span>
                <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  AI Intelligence
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                Intelligent Job Discovery & Career Operating System
              </p>
            </div>
          </button>

          {/* Mode Indicator Pill */}
          {isDemoMode ? (
            <div className="hidden md:flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-500/10 border border-amber-500/30 text-amber-300">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span>DEMO SANDBOX (Persona: {userProfile.name})</span>
            </div>
          ) : (
            <button
              id="mode-toggle-btn"
              onClick={onToggleLiveMode}
              title={isLiveMode ? "Streaming live data" : "Continuous stream active"}
              className={`hidden md:flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border transition-all ${
                isLiveMode
                  ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300 shadow-xs'
                  : 'bg-indigo-500/10 border-indigo-500/30 text-indigo-300'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${isLiveMode ? 'bg-emerald-400 animate-ping' : 'bg-indigo-400'}`} />
              <span>LIVE DATA MODE (6,060 Feeds)</span>
            </button>
          )}
        </div>

        {/* Right Action Tools */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* AI Career Copilot Quick Trigger */}
          <button
            id="nav-copilot-trigger-btn"
            onClick={onOpenCareerCopilot}
            title="Open AI Career Copilot Assistant"
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all shadow-md focus:ring-2 focus:ring-indigo-400"
          >
            <Sparkles className="w-4 h-4 text-yellow-300" />
            <span className="hidden sm:inline">AI Copilot</span>
          </button>

          {/* Voice Assistant HUD Quick Button */}
          <button
            id="nav-voice-assistant-btn"
            onClick={onOpenVoiceAssistant}
            title="Voice Assistant Mode (Alt+V)"
            className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-indigo-600/30 text-indigo-300 border border-slate-700 text-xs font-medium transition-all shadow-sm focus:ring-2 focus:ring-indigo-400"
          >
            <Mic className="w-4 h-4 text-indigo-400 animate-pulse" />
            <span className="hidden md:inline">Voice Assistant</span>
            <span className="hidden lg:inline text-[10px] opacity-70 px-1 py-0.5 bg-slate-900 rounded">Alt+V</span>
          </button>

          {/* Gamification Streak & XP Badge */}
          <div
            id="nav-gamification-pill"
            onClick={() => onNavigateTab('dashboard')}
            className="hidden lg:flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold cursor-pointer hover:bg-amber-500/20 transition-all"
            title="Continuous Learning Streak"
          >
            <Flame className="w-4 h-4 text-amber-400 fill-amber-400 animate-bounce" />
            <span>{userProfile.gamification?.streakDays || 1}d Streak</span>
            <span className="text-slate-500">|</span>
            <span className="text-amber-200">{userProfile.gamification?.xp || 150} XP</span>
          </div>

          {/* High Contrast Accessibility Toggle */}
          <button
            id="nav-high-contrast-toggle-btn"
            onClick={onToggleHighContrast}
            title="Toggle Accessibility High Contrast (Alt+C)"
            className={`p-2 rounded-lg border transition-all ${
              isHighContrast
                ? 'bg-yellow-400 text-black border-yellow-500 font-bold'
                : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
            }`}
          >
            {isHighContrast ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              id="nav-notifications-btn"
              onClick={() => setShowNotifMenu(!showNotifMenu)}
              className="p-2 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700 relative transition-all"
              title="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center animate-pulse">
                  {unreadCount}
                </span>
              )}
            </button>

            {showNotifMenu && (
              <div
                id="notifications-dropdown-panel"
                className="absolute right-0 mt-2 w-80 sm:w-96 rounded-xl bg-slate-900 border border-slate-700 shadow-2xl z-50 p-3"
              >
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800">
                  <span className="text-sm font-semibold text-white">Career Intelligence Alerts</span>
                  <span className="text-xs text-slate-400">{unreadCount} unread</span>
                </div>
                <div className="space-y-2 max-h-72 overflow-y-auto">
                  {notifications.map(n => (
                    <div
                      key={n.id}
                      onClick={() => {
                        onMarkNotificationRead(n.id);
                        if (n.linkTab) onNavigateTab(n.linkTab);
                        setShowNotifMenu(false);
                      }}
                      className={`p-2.5 rounded-lg border text-xs cursor-pointer transition-all ${
                        n.read
                          ? 'bg-slate-800/40 border-slate-800 text-slate-400'
                          : 'bg-indigo-950/40 border-indigo-500/40 text-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between font-semibold mb-1">
                        <span className="text-indigo-300">{n.title}</span>
                        <span className="text-[10px] text-slate-500">{n.timestamp}</span>
                      </div>
                      <p className="text-slate-300 line-clamp-2">{n.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* User Profile & Account Menu */}
          <div className="relative">
            <button
              id="nav-profile-menu-btn"
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center space-x-2 pl-2 pr-3 py-1 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700 transition-all text-xs text-left"
            >
              <img
                src={userProfile.avatarUrl || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(userProfile.name)}`}
                alt={userProfile.name}
                className="w-7 h-7 rounded-lg object-cover border border-indigo-500/50 bg-slate-800"
              />
              <div className="hidden sm:block">
                <p className="font-semibold text-slate-200 truncate max-w-[100px]">{userProfile.name}</p>
                <p className="text-[10px] text-indigo-400">Readiness: {userProfile.careerReadinessScore}%</p>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {showProfileMenu && (
              <div
                id="profile-dropdown-panel"
                className="absolute right-0 mt-2 w-80 rounded-xl bg-slate-900 border border-slate-700 shadow-2xl z-50 p-3 space-y-3"
              >
                {/* User info */}
                <div className="pb-2 border-b border-slate-800">
                  <p className="font-bold text-sm text-white">{userProfile.name}</p>
                  <p className="text-xs text-slate-400 truncate">{userProfile.email}</p>
                  <span className="inline-block mt-1 text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                    {isDemoMode ? 'Sandbox Persona Account' : 'Verified Authenticated User'}
                  </span>
                </div>

                {/* Primary Actions */}
                <div className="space-y-1">
                  <button
                    onClick={() => {
                      onOpenOnboarding();
                      setShowProfileMenu(false);
                    }}
                    className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-indigo-300 hover:bg-indigo-900/30 transition-all flex items-center justify-between"
                  >
                    <span className="flex items-center space-x-2">
                      <FileText className="w-3.5 h-3.5 text-indigo-400" />
                      <span>Re-upload / Update Resume</span>
                    </span>
                    <ArrowRight className="w-3 h-3 text-indigo-400" />
                  </button>

                  <button
                    onClick={() => {
                      onNavigateTab('system-db');
                      setShowProfileMenu(false);
                    }}
                    className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-slate-300 hover:bg-slate-800 transition-all flex items-center justify-between"
                  >
                    <span className="flex items-center space-x-2">
                      <Database className="w-3.5 h-3.5 text-slate-400" />
                      <span>DB Schema & Ingestion Status</span>
                    </span>
                  </button>
                </div>

                {/* Developer Demo Mode Section */}
                <div className="pt-2 border-t border-slate-800">
                  <p className="text-[10px] uppercase font-bold text-slate-500 mb-1.5">Developer Sandbox Personas</p>
                  <div className="space-y-1">
                    {DEMO_PROFILES.map(dp => (
                      <button
                        key={dp.id}
                        onClick={() => {
                          onSelectProfile(dp.profile);
                          setShowProfileMenu(false);
                        }}
                        className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-all flex items-center justify-between ${
                          userProfile.id === dp.profile.id
                            ? 'bg-indigo-600/30 text-indigo-300 font-semibold border border-indigo-500/30'
                            : 'hover:bg-slate-800 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <span className="truncate">{dp.label}</span>
                        {userProfile.id === dp.profile.id && <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0 ml-1" />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Logout Button */}
                <div className="pt-2 border-t border-slate-800">
                  <button
                    id="nav-logout-btn"
                    onClick={() => {
                      setShowProfileMenu(false);
                      onLogout();
                    }}
                    className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-rose-300 hover:bg-rose-950/40 border border-rose-500/20 transition-all flex items-center justify-between font-semibold"
                  >
                    <span className="flex items-center space-x-2">
                      <LogOut className="w-3.5 h-3.5 text-rose-400" />
                      <span>{isDemoMode ? 'Exit Demo Sandbox' : 'Sign Out of CareerOS'}</span>
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
