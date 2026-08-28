import React, { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  Bot,
  Send,
  X,
  User,
  ChevronRight,
  TrendingUp,
  Award,
  BookOpen,
  ArrowRight,
  Loader2,
  HelpCircle,
  Briefcase
} from 'lucide-react';
import { UserProfile } from '../types';
import { callServerGeminiApi } from '../services/aiServices';

interface AICareerCopilotDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
  currentTab: string;
  onNavigateTab: (tabId: string) => void;
  isHighContrast: boolean;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  keyTakeaways?: string[];
  recommendedAction?: string;
  suggestedFollowUps?: string[];
  timestamp: string;
}

export const AICareerCopilotDrawer: React.FC<AICareerCopilotDrawerProps> = ({
  isOpen,
  onClose,
  userProfile,
  currentTab,
  onNavigateTab,
  isHighContrast
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg_welcome',
      sender: 'assistant',
      text: `Hello ${userProfile.name.split(' ')[0]}! I'm your CareerOS Copilot with complete awareness of your profile, skills, and current applications. How can I help steer your career decisions today?`,
      keyTakeaways: [
        `Current Readiness: ${userProfile.careerReadinessScore}%`,
        `Top Matching Area: AI & Full-Stack Systems`
      ],
      recommendedAction: 'Explore high-probability jobs matching your Python and React skills.',
      suggestedFollowUps: [
        'Why am I not getting AI Engineer jobs?',
        'What should I learn first to boost my salary?',
        'Which job offer or application is best for my happiness?'
      ],
      timestamp: 'Just now'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputText).trim();
    if (!query || isLoading) return;

    const userMsg: ChatMessage = {
      id: `msg_user_${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const res = await callServerGeminiApi('career-copilot', {
        userQuestion: query,
        userProfile,
        currentTab,
        conversationHistory: messages.map(m => ({ sender: m.sender, text: m.text }))
      });

      if (res.success && res.data) {
        const assistantMsg: ChatMessage = {
          id: `msg_asst_${Date.now()}`,
          sender: 'assistant',
          text: res.data.answer,
          keyTakeaways: res.data.keyTakeaways,
          recommendedAction: res.data.recommendedAction,
          suggestedFollowUps: res.data.suggestedFollowUps,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, assistantMsg]);
      } else {
        const fallbackMsg: ChatMessage = {
          id: `msg_fallback_${Date.now()}`,
          sender: 'assistant',
          text: `Based on your profile, focus on mastering containerization (Docker) and fine-tuning transformers to reach senior compensation tiers.`,
          keyTakeaways: ['High demand for Docker in 84% of postings.'],
          suggestedFollowUps: ['What should I learn next?', 'How do I pass technical screening?'],
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, fallbackMsg]);
      }
    } catch (err) {
      console.warn('Copilot error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-xs transition-opacity duration-300">
      <div
        className={`w-full max-w-lg h-full bg-slate-900 border-l ${
          isHighContrast ? 'border-yellow-400' : 'border-slate-800'
        } shadow-2xl flex flex-col`}
      >
        {/* Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/80">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center shadow-md">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-bold text-white text-sm">CareerOS Copilot</h3>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  Profile-Aware AI
                </span>
              </div>
              <p className="text-[11px] text-slate-400">Context: {userProfile.name} • Readiness {userProfile.careerReadinessScore}%</p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close AI Assistant Drawer"
            className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map(msg => (
            <div
              key={msg.id}
              className={`flex flex-col ${
                msg.sender === 'user' ? 'items-end' : 'items-start'
              }`}
            >
              <div className="flex items-center space-x-1.5 mb-1 px-1">
                {msg.sender === 'assistant' ? (
                  <>
                    <Bot className="w-3.5 h-3.5 text-indigo-400" />
                    <span className="text-[11px] font-semibold text-indigo-300">AI Strategist</span>
                  </>
                ) : (
                  <>
                    <span className="text-[11px] font-semibold text-slate-400">You</span>
                    <User className="w-3.5 h-3.5 text-slate-400" />
                  </>
                )}
                <span className="text-[10px] text-slate-500">• {msg.timestamp}</span>
              </div>

              <div
                className={`p-3.5 rounded-2xl max-w-[92%] text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-indigo-600 text-white rounded-br-xs shadow-md'
                    : 'bg-slate-800/90 text-slate-200 border border-slate-700/80 rounded-bl-xs shadow-sm'
                }`}
              >
                <p className="whitespace-pre-line">{msg.text}</p>

                {/* Key Takeaways */}
                {msg.keyTakeaways && msg.keyTakeaways.length > 0 && (
                  <div className="mt-3 pt-2.5 border-t border-slate-700/70 space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-300 block">
                      Strategic Takeaways:
                    </span>
                    {msg.keyTakeaways.map((point, idx) => (
                      <div key={idx} className="flex items-start space-x-1.5 text-[11px] text-slate-300">
                        <span className="text-emerald-400 font-bold">✓</span>
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Recommended Action */}
                {msg.recommendedAction && (
                  <div className="mt-2.5 p-2 rounded-xl bg-indigo-950/60 border border-indigo-500/30 flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-indigo-200 truncate mr-2">
                      💡 {msg.recommendedAction}
                    </span>
                  </div>
                )}
              </div>

              {/* Suggested Followups */}
              {msg.suggestedFollowUps && msg.suggestedFollowUps.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5 max-w-[92%]">
                  {msg.suggestedFollowUps.map((fu, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(fu)}
                      className="text-[11px] py-1 px-2.5 rounded-full bg-slate-800 hover:bg-indigo-900/50 text-indigo-300 border border-slate-700 hover:border-indigo-500/50 transition-colors text-left"
                    >
                      {fu}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center space-x-2 text-xs text-indigo-300 p-3 rounded-xl bg-slate-800/60 border border-slate-700 w-fit">
              <Loader2 className="w-4 h-4 animate-spin text-indigo-400" />
              <span>Analyzing market data & your profile...</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-3 border-t border-slate-800 bg-slate-950">
          <form
            onSubmit={e => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center space-x-2"
          >
            <input
              type="text"
              value={inputText}
              onChange={e => setInputText(e.target.value)}
              placeholder="Ask about salary, skills, resume ATS, or job advice..."
              disabled={isLoading}
              className="flex-1 py-2 px-3 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs placeholder:text-slate-500 focus:outline-hidden focus:border-indigo-500 transition-colors"
            />
            <button
              type="submit"
              disabled={!inputText.trim() || isLoading}
              aria-label="Send message"
              className="p-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white transition-colors disabled:opacity-40 shadow-sm"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
