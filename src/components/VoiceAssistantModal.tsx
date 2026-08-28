import React, { useState, useEffect } from 'react';
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  X,
  Sparkles,
  Command,
  HelpCircle,
  ArrowRight,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { VoiceAssistantService } from '../services/voiceAssistant';
import { VoiceCommandIntent } from '../types';

interface VoiceAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExecuteCommand: (intent: VoiceCommandIntent) => void;
  isHighContrast: boolean;
}

export const VoiceAssistantModal: React.FC<VoiceAssistantModalProps> = ({
  isOpen,
  onClose,
  onExecuteCommand,
  isHighContrast
}) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [aiSpokenResponse, setAiSpokenResponse] = useState(
    'I am your AI Career Voice Assistant. Say "Show recommended jobs", "What skills am I missing", or "Start interview".'
  );
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceSupported, setVoiceSupported] = useState(true);
  const [recentIntent, setRecentIntent] = useState<VoiceCommandIntent | null>(null);

  useEffect(() => {
    setVoiceSupported(VoiceAssistantService.isSpeechSupported());
  }, []);

  useEffect(() => {
    if (isOpen) {
      setTranscript('');
      setRecentIntent(null);
      // Greet upon opening
      const greeting = 'Voice Career Assistant online. How can I help with your career discovery today?';
      setAiSpokenResponse(greeting);
      VoiceAssistantService.speak(greeting, () => setIsSpeaking(false));
      setIsSpeaking(true);
      // Auto-start listening after short delay
      const timer = setTimeout(() => {
        handleToggleListening();
      }, 1800);
      return () => clearTimeout(timer);
    } else {
      VoiceAssistantService.stopListening();
      VoiceAssistantService.stopSpeaking();
      setIsListening(false);
      setIsSpeaking(false);
    }
  }, [isOpen]);

  const handleToggleListening = () => {
    if (isListening) {
      VoiceAssistantService.stopListening();
      setIsListening(false);
    } else {
      setTranscript('');
      const started = VoiceAssistantService.startListening(
        (text, isFinal) => {
          setTranscript(text);
          if (isFinal && text.trim()) {
            handleProcessTranscript(text);
          }
        },
        (error) => {
          console.warn('Voice error:', error);
          setIsListening(false);
        },
        () => {
          setIsListening(false);
        }
      );
      if (started) setIsListening(true);
    }
  };

  const handleProcessTranscript = (text: string) => {
    VoiceAssistantService.stopListening();
    setIsListening(false);

    const intent = VoiceAssistantService.parseCommand(text);
    setRecentIntent(intent);
    setAiSpokenResponse(intent.speechFeedback);

    setIsSpeaking(true);
    VoiceAssistantService.speak(intent.speechFeedback, () => {
      setIsSpeaking(false);
    });

    onExecuteCommand(intent);
  };

  const handleQuickCommandClick = (cmd: string) => {
    setTranscript(cmd);
    handleProcessTranscript(cmd);
  };

  if (!isOpen) return null;

  return (
    <div
      id="voice-assistant-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="AI Voice Career Assistant"
    >
      <div
        className={`relative w-full max-w-2xl rounded-2xl border shadow-2xl p-6 sm:p-8 transition-all ${
          isHighContrast
            ? 'bg-black border-yellow-400 text-yellow-300'
            : 'bg-slate-900 border-slate-700 text-slate-100'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/30 border border-indigo-500/50 flex items-center justify-center text-indigo-400">
              <Mic className={`w-5 h-5 ${isListening ? 'animate-pulse text-rose-400' : ''}`} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white flex items-center space-x-2">
                <span>Voice-First Accessible Dashboard</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  Screen-Reader & Voice Ready
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Control the entire platform through natural spoken voice commands
              </p>
            </div>
          </div>

          <button
            id="close-voice-modal-btn"
            onClick={onClose}
            aria-label="Close Voice Assistant"
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white border border-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Central Audio Waveform & Microphone Visualizer */}
        <div className="py-8 flex flex-col items-center justify-center text-center space-y-4">
          <button
            id="voice-mic-trigger-btn"
            onClick={handleToggleListening}
            aria-label={isListening ? 'Stop Listening' : 'Start Listening to Voice Command'}
            className={`relative w-24 h-24 rounded-full flex items-center justify-center transition-all shadow-xl ${
              isListening
                ? 'bg-rose-600 hover:bg-rose-500 text-white ring-8 ring-rose-500/20 animate-pulse'
                : 'bg-indigo-600 hover:bg-indigo-500 text-white ring-4 ring-indigo-500/30 hover:scale-105'
            }`}
          >
            {isListening ? <Mic className="w-10 h-10" /> : <MicOff className="w-10 h-10" />}
          </button>

          {/* Animated Waveform Bars */}
          <div className="flex items-center space-x-1.5 h-8">
            {[40, 75, 55, 90, 60, 80, 45, 95, 70, 50, 85, 65].map((height, idx) => (
              <span
                key={idx}
                className={`w-1.5 rounded-full transition-all duration-200 ${
                  isListening || isSpeaking
                    ? 'bg-indigo-400 animate-pulse'
                    : 'bg-slate-700'
                }`}
                style={{
                  height: isListening || isSpeaking ? `${height}%` : '20%',
                  animationDelay: `${idx * 80}ms`
                }}
              />
            ))}
          </div>

          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
            {isListening
              ? 'Listening... Speak your command now'
              : isSpeaking
              ? 'Voice Assistant is speaking...'
              : 'Click Microphone or say "Hey CareerOS"'}
          </p>

          {/* Live User Transcript */}
          {transcript && (
            <div className="w-full p-3 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-slate-200">
              <span className="text-xs text-slate-400 font-semibold block mb-0.5">You said:</span>
              "{transcript}"
            </div>
          )}

          {/* AI Response Output */}
          <div className="w-full p-4 rounded-xl bg-indigo-950/40 border border-indigo-500/30 text-sm text-indigo-200 flex items-start space-x-3 text-left">
            <Sparkles className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
            <div>
              <span className="text-xs font-bold text-indigo-300 block mb-1">Career Copilot Response:</span>
              <p className="text-slate-200 leading-relaxed">{aiSpokenResponse}</p>
            </div>
          </div>
        </div>

        {/* Suggested Voice Commands Section */}
        <div className="pt-2 border-t border-slate-800 space-y-2">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Try Spoken Commands:
          </p>
          <div className="flex flex-wrap gap-2">
            {[
              'Show me recommended jobs',
              'Find remote AI jobs',
              'What skills am I missing?',
              'What should I learn next?',
              'Compare these two jobs',
              'What is my career readiness score?',
              'Start an interview',
              'Read my notifications',
              'Switch to high contrast'
            ].map((cmd, i) => (
              <button
                key={i}
                onClick={() => handleQuickCommandClick(cmd)}
                className="text-xs px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 hover:border-indigo-500/40 transition-all flex items-center space-x-1"
              >
                <span>"{cmd}"</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
