import React, { useState } from 'react';
import {
  Mic,
  MicOff,
  Sparkles,
  Volume2,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  ArrowRight,
  ShieldCheck,
  Loader2,
  Award,
  BookOpen,
  MessageSquare
} from 'lucide-react';
import {
  ResponsiveContainer,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis
} from 'recharts';
import { InterviewMode, InterviewQuestionItem, UserProfile } from '../../types';
import { VoiceAssistantService } from '../../services/voiceAssistant';
import { callServerGeminiApi } from '../../services/aiServices';
import confetti from 'canvas-confetti';

interface InterviewSimulatorViewProps {
  userProfile: UserProfile;
  onUpdateUserXp: (xpDelta: number) => void;
  isHighContrast: boolean;
}

const SAMPLE_QUESTIONS: Record<InterviewMode, InterviewQuestionItem[]> = {
  technical: [
    {
      id: 'q_tech_1',
      mode: 'technical',
      question: 'Explain how you would design and optimize a Retrieval-Augmented Generation (RAG) system for low latency and high relevance in production.',
      idealAnswerKeyPoints: ['Chunking strategies', 'Vector embeddings & Qdrant/Milvus', 'Hybrid sparse-dense reranking', 'Caching & quantization'],
      targetSkills: ['RAG', 'Vector Databases', 'Python', 'FastAPI']
    },
    {
      id: 'q_tech_2',
      mode: 'technical',
      question: 'How do you handle database concurrency, race conditions, and distributed transactions across microservices?',
      idealAnswerKeyPoints: ['Optimistic vs Pessimistic locking', 'Saga pattern', 'Two-phase commit (2PC)', 'Event sourcing with Kafka'],
      targetSkills: ['PostgreSQL', 'Microservices', 'System Design']
    },
    {
      id: 'q_tech_3',
      mode: 'technical',
      question: 'What are the main performance bottlenecks when fine-tuning Large Language Models, and how does LoRA/QLoRA mitigate memory overhead?',
      idealAnswerKeyPoints: ['Rank decomposition matrices (A and B)', '4-bit NormalFloat quantization', 'Frozen base model weights', 'VRAM reduction'],
      targetSkills: ['PyTorch', 'Large Language Models (LLMs)', 'Machine Learning']
    }
  ],
  behavioral: [
    {
      id: 'q_beh_1',
      mode: 'behavioral',
      question: 'Describe a challenging engineering failure or production outage you caused or experienced, and how you resolved and conducted the post-mortem.',
      idealAnswerKeyPoints: ['STAR format', 'Blameless post-mortem', 'Root-cause analysis (5 Whys)', 'Preventative automation'],
      targetSkills: ['Problem Solving', 'Communication', 'Incident Response']
    },
    {
      id: 'q_beh_2',
      mode: 'behavioral',
      question: 'Tell me about a time you strongly disagreed with a senior engineer or product manager on architectural direction. How did you handle it?',
      idealAnswerKeyPoints: ['Data-driven prototyping', 'Empathetic listening', 'Tradeoff matrix', 'Disagree and commit'],
      targetSkills: ['Collaboration', 'Leadership', 'Emotional Intelligence']
    }
  ],
  hr: [
    {
      id: 'q_hr_1',
      mode: 'hr',
      question: 'Why are you specifically interested in this domain, and where do you envision your engineering career in 3 to 5 years?',
      idealAnswerKeyPoints: ['Alignment with company mission', 'Clear technical growth milestones', 'Mentorship and leadership aspiration'],
      targetSkills: ['Career Vision', 'Communication']
    }
  ],
  role_specific: [
    {
      id: 'q_role_1',
      mode: 'role_specific',
      question: 'Walk me through how you architected your most impactful portfolio project from scratch, including tech stack choices and scalability constraints.',
      idealAnswerKeyPoints: ['Architecture overview', 'Tradeoffs between frameworks', 'Quantified results/metrics', 'Future roadmap'],
      targetSkills: ['Full Stack', 'Architecture', 'Project Delivery']
    }
  ]
};

export const InterviewSimulatorView: React.FC<InterviewSimulatorViewProps> = ({
  userProfile,
  onUpdateUserXp,
  isHighContrast
}) => {
  const [selectedMode, setSelectedMode] = useState<InterviewMode>('technical');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isListening, setIsListening] = useState(false);
  const [userTranscript, setUserTranscript] = useState('');
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluationResult, setEvaluationResult] = useState<any>(null);

  const currentQuestions = SAMPLE_QUESTIONS[selectedMode] || SAMPLE_QUESTIONS.technical;
  const activeQuestion = currentQuestions[currentQuestionIndex] || currentQuestions[0];

  const handleReadQuestion = () => {
    VoiceAssistantService.speak(activeQuestion.question);
  };

  const handleToggleAudioRecord = () => {
    if (isListening) {
      VoiceAssistantService.stopListening();
      setIsListening(false);
    } else {
      const started = VoiceAssistantService.startListening(
        (text, isFinal) => {
          setUserTranscript(prev => (prev ? `${prev} ${text}` : text));
        },
        err => {
          console.warn('Voice recognition error:', err);
          setIsListening(false);
        },
        () => setIsListening(false)
      );
      if (started) setIsListening(true);
    }
  };

  const handleEvaluateAnswer = async () => {
    if (!userTranscript.trim()) return;
    setIsEvaluating(true);
    try {
      const res = await callServerGeminiApi('interview-evaluate', {
        question: activeQuestion.question,
        userAnswer: userTranscript,
        mode: selectedMode,
        targetRole: 'AI & Full Stack Engineer'
      });

      if (res.success && res.evaluation) {
        setEvaluationResult(res.evaluation);
        confetti({
          particleCount: 70,
          spread: 50,
          origin: { y: 0.6 }
        });
        onUpdateUserXp(200); // Reward XP for completing mock interview
      }
    } catch (err) {
      console.warn('Interview evaluation error:', err);
    } finally {
      setIsEvaluating(false);
    }
  };

  const handleNextQuestion = () => {
    setEvaluationResult(null);
    setUserTranscript('');
    setCurrentQuestionIndex(prev => (prev + 1) % currentQuestions.length);
  };

  const radarData = evaluationResult
    ? [
        { metric: 'Technical Depth', score: evaluationResult.technicalScore || 80 },
        { metric: 'Communication', score: evaluationResult.communicationScore || 85 },
        { metric: 'Confidence', score: evaluationResult.confidenceScore || 75 },
        { metric: 'Structure & STAR', score: 82 },
        { metric: 'Problem Solving', score: 88 }
      ]
    : [];

  return (
    <div id="interview-simulator-view" className="space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4 shadow-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30">
                Voice & Text AI Simulator
              </span>
              <span className="text-xs text-slate-400">FAANG & Unicorn Standards</span>
            </div>
            <h2 className="text-xl font-extrabold text-white mt-1 flex items-center space-x-2">
              <Mic className="w-5 h-5 text-rose-400" />
              <span>AI Technical & Behavioral Mock Interviewer</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5 max-w-2xl">
              Practice real-time technical scenarios, speak or type your response, and receive instant rubric scoring, blindspot detection, and dynamic follow-up probing.
            </p>
          </div>

          {/* Mode Selector */}
          <div className="flex items-center space-x-1.5 p-1 bg-slate-800 rounded-xl border border-slate-700">
            {(['technical', 'behavioral', 'hr', 'role_specific'] as InterviewMode[]).map(mode => (
              <button
                key={mode}
                onClick={() => {
                  setSelectedMode(mode);
                  setCurrentQuestionIndex(0);
                  setEvaluationResult(null);
                  setUserTranscript('');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase transition-all ${
                  selectedMode === mode
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {mode.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Active Question Arena */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Question Card & Recording Area (2 cols) */}
        <div className="lg:col-span-2 space-y-4">
          {/* Question Box */}
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">
                Question {currentQuestionIndex + 1} of {currentQuestions.length} • {selectedMode.toUpperCase()}
              </span>

              <button
                onClick={handleReadQuestion}
                className="flex items-center space-x-1.5 px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
              >
                <Volume2 className="w-4 h-4 text-indigo-400" />
                <span>Listen to Question</span>
              </button>
            </div>

            <h3 className="text-lg font-bold text-white leading-snug">{activeQuestion.question}</h3>

            {/* Target Skills Tags */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {activeQuestion.targetSkills.map(s => (
                <span
                  key={s}
                  className="text-[10px] px-2.5 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Transcript / Input Area */}
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold text-slate-300">Your Candidate Response Transcript</span>
                {isListening && (
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-400 font-bold border border-rose-500/30 animate-pulse">
                    Live Recording Active
                  </span>
                )}
              </div>

              {/* Voice Record Button */}
              <button
                onClick={handleToggleAudioRecord}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-all ${
                  isListening
                    ? 'bg-rose-600 text-white ring-4 ring-rose-500/20 animate-pulse'
                    : 'bg-indigo-600/30 text-indigo-300 hover:bg-indigo-600/40 border border-indigo-500/40'
                }`}
              >
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                <span>{isListening ? 'Stop Recording' : 'Speak Answer (Mic)'}</span>
              </button>
            </div>

            <textarea
              rows={6}
              value={userTranscript}
              onChange={e => setUserTranscript(e.target.value)}
              placeholder="Speak using your microphone or type your complete technical response here..."
              className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 text-xs focus:ring-2 focus:ring-indigo-500 leading-relaxed"
            />

            {/* Evaluation Actions */}
            <div className="flex items-center justify-between pt-2">
              <button
                onClick={() => setUserTranscript('')}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 text-xs flex items-center space-x-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>

              <button
                id="run-ai-interview-evaluate-btn"
                onClick={handleEvaluateAnswer}
                disabled={isEvaluating || !userTranscript.trim()}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-indigo-600 hover:from-rose-500 hover:to-indigo-500 text-white font-bold text-xs flex items-center space-x-2 shadow-lg disabled:opacity-50"
              >
                {isEvaluating ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Evaluating Response with Gemini AI...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Submit & Evaluate with AI</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Right: AI Scorecard & Feedback Panel (1 col) */}
        <div className="space-y-4">
          {evaluationResult ? (
            <div className="p-5 rounded-2xl bg-slate-900/90 border border-indigo-500/40 space-y-4 shadow-xl animate-fadeIn">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <h3 className="text-sm font-bold text-white flex items-center space-x-1.5">
                  <Award className="w-4 h-4 text-amber-400" />
                  <span>Interview Evaluation Scorecard</span>
                </h3>
                <span className="text-xl font-extrabold text-emerald-400">
                  {evaluationResult.overallScore}%
                </span>
              </div>

              {/* Metric Scores Strip */}
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700">
                  <p className="text-[10px] text-slate-400 font-semibold">Technical</p>
                  <p className="text-sm font-bold text-white mt-0.5">{evaluationResult.technicalScore}%</p>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700">
                  <p className="text-[10px] text-slate-400 font-semibold">Clarity</p>
                  <p className="text-sm font-bold text-cyan-400 mt-0.5">{evaluationResult.communicationScore}%</p>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700">
                  <p className="text-[10px] text-slate-400 font-semibold">Confidence</p>
                  <p className="text-sm font-bold text-emerald-400 mt-0.5">{evaluationResult.confidenceScore}%</p>
                </div>
              </div>

              {/* Strengths */}
              <div className="space-y-1 text-xs">
                <p className="font-bold text-emerald-400 flex items-center space-x-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Demonstrated Strengths</span>
                </p>
                <ul className="space-y-1 text-slate-300 text-[11px]">
                  {evaluationResult.strengths?.map((s: string, idx: number) => (
                    <li key={idx} className="flex items-start space-x-1">
                      <span className="text-emerald-500">•</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Missing Concepts */}
              {evaluationResult.missingKeyConcepts && evaluationResult.missingKeyConcepts.length > 0 && (
                <div className="space-y-1 text-xs">
                  <p className="font-bold text-amber-400 flex items-center space-x-1">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>Missing Concepts & Blindspots</span>
                  </p>
                  <ul className="space-y-1 text-slate-300 text-[11px]">
                    {evaluationResult.missingKeyConcepts.map((m: string, idx: number) => (
                      <li key={idx} className="flex items-start space-x-1">
                        <span className="text-amber-500">•</span>
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Follow-up Question */}
              {evaluationResult.followUpQuestion && (
                <div className="p-3 rounded-xl bg-indigo-950/50 border border-indigo-500/30 text-xs space-y-1">
                  <p className="font-bold text-indigo-300 flex items-center space-x-1">
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Interviewer Follow-Up Probe:</span>
                  </p>
                  <p className="text-slate-200 text-[11px] leading-relaxed">
                    "{evaluationResult.followUpQuestion}"
                  </p>
                </div>
              )}

              <button
                onClick={handleNextQuestion}
                className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center space-x-1.5 shadow-md"
              >
                <span>Next Question (+200 XP)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 text-center space-y-3 text-xs text-slate-400">
              <Award className="w-8 h-8 text-slate-600 mx-auto" />
              <p className="font-semibold text-slate-300">Awaiting Your Answer</p>
              <p className="text-[11px] text-slate-500">
                Speak into the microphone or type your response, then click Submit to receive instant multi-dimensional evaluation.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
