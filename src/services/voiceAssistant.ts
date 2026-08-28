import { VoiceCommandIntent } from '../types';

// Web Speech API interface declarations for TypeScript
interface IWindow extends Window {
  SpeechRecognition?: any;
  webkitSpeechRecognition?: any;
}

export class VoiceAssistantService {
  private static recognition: any = null;
  private static synth: SpeechSynthesis | null = typeof window !== 'undefined' ? window.speechSynthesis : null;

  static isSpeechSupported(): boolean {
    if (typeof window === 'undefined') return false;
    const win = window as IWindow;
    return Boolean(win.SpeechRecognition || win.webkitSpeechRecognition);
  }

  static speak(text: string, onEnd?: () => void): void {
    if (!this.synth) return;
    this.synth.cancel(); // cancel any pending speech

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.lang = 'en-US';

    if (onEnd) {
      utterance.onend = onEnd;
      utterance.onerror = onEnd;
    }

    this.synth.speak(utterance);
  }

  static stopSpeaking(): void {
    if (this.synth) {
      this.synth.cancel();
    }
  }

  static startListening(
    onResult: (transcript: string, isFinal: boolean) => void,
    onError: (error: string) => void,
    onEnd: () => void
  ): boolean {
    if (!this.isSpeechSupported()) {
      onError('Speech recognition is not supported in this browser. Please use Chrome, Edge, or Safari.');
      return false;
    }

    const win = window as IWindow;
    const SpeechRecognitionClass = win.SpeechRecognition || win.webkitSpeechRecognition;

    try {
      this.recognition = new SpeechRecognitionClass();
      this.recognition.continuous = false;
      this.recognition.interimResults = true;
      this.recognition.lang = 'en-US';

      this.recognition.onresult = (event: any) => {
        let interimTranscript = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }

        const text = finalTranscript || interimTranscript;
        onResult(text, Boolean(finalTranscript));
      };

      this.recognition.onerror = (event: any) => {
        console.warn('Speech recognition event error:', event.error);
        if (event.error !== 'no-speech') {
          onError(`Speech recognition notice: ${event.error}`);
        }
      };

      this.recognition.onend = () => {
        onEnd();
      };

      this.recognition.start();
      return true;
    } catch (e: any) {
      console.warn('Failed to start speech recognition:', e);
      onError(e.message || 'Could not start audio listener');
      return false;
    }
  }

  static stopListening(): void {
    if (this.recognition) {
      try {
        this.recognition.stop();
      } catch (e) {
        // ignore
      }
      this.recognition = null;
    }
  }

  /**
   * Translates spoken natural language commands into platform navigation & filter intents
   */
  static parseCommand(transcript: string): VoiceCommandIntent {
    const raw = transcript.toLowerCase().trim();

    // 1. Navigation / Discovery
    if (raw.includes('recommended job') || raw.includes('show jobs') || raw.includes('job discovery') || raw.includes('find job')) {
      if (raw.includes('remote')) {
        return {
          action: 'SEARCH_JOBS',
          targetTab: 'jobs',
          parameters: { workMode: 'Remote', search: raw.includes('ai') ? 'AI' : '' },
          speechFeedback: 'Navigating to Job Discovery and filtering for remote opportunities.'
        };
      }
      return {
        action: 'NAVIGATE',
        targetTab: 'jobs',
        speechFeedback: 'Opening Job Discovery with your personalized matching recommendations.'
      };
    }

    if (raw.includes('internship') || raw.includes('stipend')) {
      return {
        action: 'NAVIGATE',
        targetTab: 'internships',
        speechFeedback: 'Opening recommended tech internships matching your degree and graduation batch.'
      };
    }

    // 2. Skill Gap
    if (raw.includes('skill gap') || raw.includes('missing skill') || raw.includes('what skills am i missing') || raw.includes('missing')) {
      return {
        action: 'SKILL_GAP',
        targetTab: 'skillgap',
        speechFeedback: 'Analyzing your skill gaps. Opening the Skill Gap Analyzer dashboard.'
      };
    }

    // 3. Learning Path
    if (raw.includes('learning') || raw.includes('what should i learn') || raw.includes('roadmap') || raw.includes('course')) {
      return {
        action: 'LEARNING',
        targetTab: 'learning',
        speechFeedback: 'Navigating to your personalized Learning Path engine and step-by-step roadmaps.'
      };
    }

    // 4. Salary & Happiness / Compare
    if (raw.includes('happiness') || raw.includes('satisfaction') || raw.includes('salary vs') || raw.includes('compare')) {
      return {
        action: 'COMPARE',
        targetTab: 'salary-happiness',
        speechFeedback: 'Opening the Salary versus Career Happiness Analyzer.'
      };
    }

    // 5. Mentor
    if (raw.includes('mentor') || raw.includes('guidance') || raw.includes('adviser')) {
      return {
        action: 'NAVIGATE',
        targetTab: 'mentors',
        speechFeedback: 'Opening AI Mentor Matching with verified engineering leaders.'
      };
    }

    // 6. Interview Simulator
    if (raw.includes('interview') || raw.includes('mock') || raw.includes('simulator') || raw.includes('practice')) {
      return {
        action: 'START_INTERVIEW',
        targetTab: 'interview',
        speechFeedback: 'Launching the AI Interview Simulator. Get ready for your practice session.'
      };
    }

    // 7. Resume Builder
    if (raw.includes('resume') || raw.includes('ats') || raw.includes('cv')) {
      return {
        action: 'NAVIGATE',
        targetTab: 'resume',
        speechFeedback: 'Opening the AI Resume Builder and ATS Optimizer.'
      };
    }

    // 8. Career Readiness Score
    if (raw.includes('readiness') || raw.includes('score') || raw.includes('how ready am i')) {
      return {
        action: 'READ_READINESS',
        targetTab: 'dashboard',
        speechFeedback: 'Your current Career Readiness Score is 84 percent, with high strengths in technical problem solving and projects.'
      };
    }

    // 9. Notifications
    if (raw.includes('notification') || raw.includes('alert') || raw.includes('updates')) {
      return {
        action: 'READ_NOTIFICATIONS',
        targetTab: 'notifications',
        speechFeedback: 'Opening your notifications. You have 3 unread job alerts and an upcoming interview reminder.'
      };
    }

    // 10. Market Trends
    if (raw.includes('market') || raw.includes('trend') || raw.includes('demand') || raw.includes('analytics')) {
      return {
        action: 'NAVIGATE',
        targetTab: 'market',
        speechFeedback: 'Opening Real-time Job Market Intelligence and skill demand trends.'
      };
    }

    // 11. High Contrast / Accessibility
    if (raw.includes('high contrast') || raw.includes('contrast') || raw.includes('theme') || raw.includes('dark mode')) {
      return {
        action: 'TOGGLE_CONTRAST',
        speechFeedback: 'Toggling accessibility high-contrast visual display mode.'
      };
    }

    // 12. Help
    if (raw.includes('help') || raw.includes('what can you do') || raw.includes('commands')) {
      return {
        action: 'HELP',
        speechFeedback: 'You can say: Show recommended jobs, What skills am I missing, What should I learn next, Open interview simulator, Compare jobs, or Check my readiness score.'
      };
    }

    return {
      action: 'UNKNOWN',
      speechFeedback: `I heard: "${transcript}". Try asking "Show recommended jobs", "What skills am I missing", or "Start an interview".`
    };
  }
}
