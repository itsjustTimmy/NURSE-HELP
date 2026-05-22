import React, { useState, useEffect } from "react";
import { Quiz, QuizQuestion } from "../types";
import { ShieldCheck, Timer, AlertTriangle, ArrowRight, BarChart3, TrendingUp, RefreshCw, Star, ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface MockExamViewProps {
  mockQuizzes: Quiz[];
  onMockSubmit: (score: {
    quizTitle: string;
    subject: string;
    score: number;
    totalQuestions: number;
    timeSpentSeconds: number;
    isMock: boolean;
  }) => void;
}

export interface MockResultState {
  score: number;
  total: number;
  timeSpent: number;
  accuracy: number;
  weakTopics: string[];
  strongTopics: string[];
  recommendations: string[];
}

export default function MockExamView({ mockQuizzes, onMockSubmit }: MockExamViewProps) {
  const [activeExam, setActiveExam] = useState<Quiz | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState<{ [key: string]: string }>({});
  const [examTime, setExamTime] = useState(0); // in seconds
  const [isRunning, setIsRunning] = useState(false);
  
  // Results details display state
  const [resultsState, setResultsState] = useState<MockResultState | null>(null);

  // Full-exam total permitted time (e.g. 5 minutes for trial, count down from 300s)
  const MAX_SECONDS = 300;

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning && examTime > 0) {
      interval = setInterval(() => {
        setExamTime((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            setIsRunning(false);
            autoSubmitExam();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, examTime]);

  const startExam = (exam: Quiz) => {
    setActiveExam(exam);
    setCurrentIdx(0);
    setUserAnswers({});
    setExamTime(MAX_SECONDS);
    setIsRunning(true);
    setResultsState(null);
  };

  const handleSelect = (opt: string) => {
    if (!activeExam) return;
    const qId = activeExam.questions[currentIdx].id;
    setUserAnswers((prev) => ({ ...prev, [qId]: opt }));
  };

  const calculateTopicAnalytics = (exam: Quiz, answers: { [key: string]: string }) => {
    let correctCount = 0;
    
    // Evaluate topics based on question index distributions
    // Questions 0-1: Anatomy & Sensory System
    // Question 2: Pharmacology / Cardiac Digoxin
    // Question 3: Burns
    // Question 4: FGM / Gynecology
    const topicPerformance: { [key: string]: { correct: number; total: number } } = {
      "Sensory Anatomy & ABC priority": { correct: 0, total: 0 },
      "Psychiatric Medicine & Schizophrenia": { correct: 0, total: 0 },
      "Pharmacology & Cardio calculations": { correct: 0, total: 0 },
      "Burns & Airway Management": { correct: 0, total: 0 },
      "Maternal Ethics & Gynecology": { correct: 0, total: 0 }
    };

    exam.questions.forEach((q, idx) => {
      const isCorrect = answers[q.id] === q.correctAnswer;
      if (isCorrect) correctCount++;
      
      let topic = "Sensory Anatomy & ABC priority";
      if (idx === 1) topic = "Psychiatric Medicine & Schizophrenia";
      if (idx === 2) topic = "Pharmacology & Cardio calculations";
      if (idx === 3) topic = "Burns & Airway Management";
      if (idx === 4) topic = "Maternal Ethics & Gynecology";

      topicPerformance[topic].total++;
      if (isCorrect) {
        topicPerformance[topic].correct++;
      }
    });

    const strong: string[] = [];
    const weak: string[] = [];
    const recs: string[] = [];

    Object.entries(topicPerformance).forEach(([topic, perf]) => {
      const rate = perf.total ? (perf.correct / perf.total) * 100 : 0;
      if (rate >= 80) {
        strong.push(topic);
      } else {
        weak.push(topic);
        if (topic.includes("Pharmacology")) {
          recs.push("Review intermediate NPH peak levels and drip rate formulas inside the Study Guide! 💊");
        } else if (topic.includes("Burns")) {
          recs.push("Confirm airway thermal inhalation symptoms vs radiation burns! 🧯");
        } else if (topic.includes("Psychiatric")) {
          recs.push("Review schizophrenia subtypes prognosis (Hebephrenic has worst prognosis!) 🧠");
        } else {
          recs.push(`Spend 10 mins reading core summaries on ${topic} to secure top-tier marks 💖`);
        }
      }
    });

    if (recs.length === 0) {
      recs.push("No specific weaknesses detected! You are a brilliant nursing oracle! ✨🏆");
    }

    return {
      score: correctCount,
      total: exam.questions.length,
      timeSpent: MAX_SECONDS - examTime,
      accuracy: Math.round((correctCount / exam.questions.length) * 100),
      strongTopics: strong.length ? strong : ["Fundamentals of Nursing"],
      weakTopics: weak.length ? weak : ["Perfect profile"],
      recommendations: recs
    };
  };

  const autoSubmitExam = () => {
    if (!activeExam) return;
    setIsRunning(false);
    
    const results = calculateTopicAnalytics(activeExam, userAnswers);

    onMockSubmit({
      quizTitle: activeExam.title,
      subject: activeExam.subject,
      score: results.score,
      totalQuestions: results.total,
      timeSpentSeconds: results.timeSpent,
      isMock: true
    });

    setResultsState(results);
    setActiveExam(null);
  };

  const submitExamWithConfirmation = () => {
    if (window.confirm("Babe, are you sure you want to turn in your pre-council mock script? No fear, you are going to shine! 🥰 Scroll up and hit confirm!")) {
      autoSubmitExam();
    }
  };

  const formatMinSec = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <div className="flex flex-col gap-6 animate-fade-in pb-8">
      {/* MOCK RESULTS PERFORMANCE SHEET */}
      {resultsState && (
        <div className="flex flex-col gap-5 bg-[#121212] rounded-3xl p-5 border border-[#222] shadow-2xl animate-scale-up">
          <div className="flex flex-col items-center justify-center p-4 bg-[#141414] rounded-2xl border border-[#222] text-center">
            <ShieldCheck className="w-12 h-12 text-[#C5A059] animate-pulse mb-2" />
            <h3 className="font-sans font-bold text-lg text-white">Pre-Council Script Evaluated!</h3>
            <p className="text-[10px] text-slate-400">Nigerian Board of Nursing syllabus parameters matched 💖</p>
          </div>

          <div className="grid grid-cols-2 gap-3 text-center">
            <div className="bg-[#141414] p-3 rounded-2xl border border-[#222]">
              <span className="text-[10px] text-slate-400 font-mono font-bold uppercase">Mock accuracy</span>
              <p className="text-xl font-sans font-bold text-[#C5A059] mt-1">{resultsState.accuracy}%</p>
            </div>
            <div className="bg-[#141414] p-3 rounded-2xl border border-[#222]">
              <span className="text-[10px] text-slate-400 font-mono font-bold uppercase">Time Spent</span>
              <p className="text-xl font-sans font-bold text-[#C5A059] mt-1">{formatMinSec(resultsState.timeSpent)}</p>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-[#222] pt-4">
            <div className="flex items-center gap-1.5 px-1">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              <span className="text-[10px] font-mono font-bold uppercase text-slate-400">My strong suit areas</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {resultsState.strongTopics.map((t) => (
                <span key={t} className="px-2.5 py-1 bg-emerald-950/20 text-emerald-300 text-[10px] font-bold rounded-lg border border-emerald-900/40">
                  {t} ✨
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-[#222] pt-3">
            <div className="flex items-center gap-1.5 px-1">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              <span className="text-[10px] font-mono font-bold uppercase text-slate-400">Needs focused revision</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {resultsState.weakTopics.map((t) => (
                <span key={t} className="px-2.5 py-1 bg-rose-950/20 text-rose-300 text-[10px] font-bold rounded-lg border border-rose-900/40">
                  {t} 🥺
                </span>
              ))}
            </div>
          </div>

          {/* Core recommendation cards */}
          <div className="flex flex-col gap-2.5 border-t border-[#222] pt-3">
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider px-1">Suggested Revision Tasks</span>
            {resultsState.recommendations.map((rec, i) => (
              <p key={i} className="p-3 bg-[#141414] rounded-xl border border-[#222] text-[11px] font-medium text-slate-300 leading-relaxed shadow-xs">
                {rec}
              </p>
            ))}
          </div>

          <button
            onClick={() => setResultsState(null)}
            className="w-full py-3 bg-[#C5A059] hover:bg-[#D4B26F] text-black font-bold rounded-2xl text-xs shadow-md transition-all active:scale-95 text-center"
          >
            Review Question Pool
          </button>
        </div>
      )}

      {/* BEFORE SELECTING ACTIVE EXAM */}
      {!activeExam && !resultsState && (
        <div className="flex flex-col gap-5">
          <div>
            <h2 className="font-sans font-bold text-xl text-white flex items-center gap-1.5">
              Mock Exam Environment <span className="text-[#C5A059] animate-pulse">🛡️🩺</span>
            </h2>
            <p className="text-xs text-slate-400 font-medium font-sans">Simulate the pre-council qualifying stress under a controlled timer pool.</p>
          </div>

          <div className="p-5 rounded-3xl bg-[#121212] border border-[#222] flex flex-col gap-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5 animate-pulse" />
              <div className="text-slate-300">
                <span className="text-xs font-bold font-sans text-[#C5A059]">Qualifying Rules:</span>
                <ul className="list-disc pl-4 text-[10px] flex flex-col gap-1.5 mt-2 font-medium">
                  <li>Strict countdown clock (5 minutes total for trial run)</li>
                  <li>Auto-submits instantly when time expires</li>
                  <li>Deep diagnostic profiling returned after script grading</li>
                  <li>Questions randomized from pre-council paper papers</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3.5">
            {mockQuizzes.map((exam) => (
              <div
                key={exam.id}
                className="bg-[#121212] hover:bg-[#181818] cursor-pointer p-5 rounded-3xl border border-[#222] shadow-md flex flex-col gap-3.5 relative transition-all active:scale-98"
                onClick={() => startExam(exam)}
              >
                <div className="flex justify-between items-center">
                  <span className="px-3 py-1 bg-[#1a1a1a] text-[#C5A059] text-[10px] font-bold rounded-full border border-[#C5A059]/10">
                    Syllabus Mock Exam
                  </span>
                  <span className="text-[10px] font-mono text-slate-400 font-bold">{exam.questions.length} Items</span>
                </div>

                <div>
                  <h3 className="font-sans font-bold text-sm text-white">{exam.title}</h3>
                  <p className="text-[10px] text-slate-500 font-mono mt-1">July board papers & official nursing syllabus distributions</p>
                </div>

                <div className="flex items-center justify-between font-mono font-bold text-xs pt-2 border-t border-[#222] text-[#C5A059]">
                  <span className="flex items-center gap-1.5">
                    <Timer className="w-4 h-4" /> 5:00 Time Limit
                  </span>
                  <span className="px-3.5 py-1.5 bg-gradient-to-r from-[#C5A059] to-[#D4B26F] text-black rounded-xl font-sans font-bold flex items-center gap-1 text-[11px] shadow-sm">
                    Enter Hall <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ACTIVE HALL EXAM RUNNING */}
      {activeExam && isRunning && (
        <div className="flex flex-col gap-5 animate-slide-up">
          <div className="p-4 bg-rose-950/20 rounded-2xl border border-rose-900/40 flex justify-between items-center z-10 sticky top-0">
            <div className="flex items-center gap-2 text-rose-400">
              <Timer className="w-5 h-5 animate-pulse" />
              <div className="font-mono text-sm font-bold">
                Time Remaining: <span className="text-rose-500">{formatMinSec(examTime)}</span>
              </div>
            </div>

            <button
              onClick={submitExamWithConfirmation}
              className="px-4 py-1.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-full shadow-md active:scale-95 transition-all"
            >
              Hand-In Script ✍️
            </button>
          </div>

          <div className="flex items-center justify-between text-xs font-mono font-bold text-slate-400 px-1">
            <span>Exam Item {currentIdx + 1} of {activeExam.questions.length}</span>
            <span>Progress: {Math.round((Object.keys(userAnswers).length / activeExam.questions.length) * 100)}%</span>
          </div>

          {/* Main Question view */}
          <div className="bg-[#121212] rounded-3xl p-6 border border-[#222] shadow-2xl flex flex-col gap-3">
            <span className="text-[19px] font-mono font-bold text-[#C5A059] tracking-widest uppercase mb-1">Nursing qualifying question</span>
            <p className="font-sans font-medium text-white text-sm leading-relaxed">
              {activeExam.questions[currentIdx].questionText}
            </p>
          </div>

          {/* Options grid */}
          <div className="flex flex-col gap-3">
            {activeExam.questions[currentIdx].options.map((opt, i) => {
              const letter = ["A", "B", "C", "D"][i];
              const isSelected = userAnswers[activeExam.questions[currentIdx].id] === opt;

              return (
                <button
                  key={opt}
                  onClick={() => handleSelect(opt)}
                  className={`p-4 rounded-2xl border text-left text-xs leading-relaxed transition-all flex items-center gap-3 ${
                    isSelected
                      ? "bg-[#222] border-[#C5A059] text-white font-bold scale-101"
                      : "bg-[#121212] border-[#222] text-slate-300 hover:bg-[#181818]"
                  }`}
                >
                  <span className="h-6 w-6 font-mono font-bold text-xs rounded-lg bg-[#222] border border-[#333] text-[#C5A059] flex items-center justify-center shrink-0">
                    {letter}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          {/* Nav buttons */}
          <div className="flex items-center justify-between gap-3 mt-4">
            <button
              onClick={() => setCurrentIdx((p) => Math.max(0, p - 1))}
              disabled={currentIdx === 0}
              className={`flex-1 py-3 rounded-xl font-bold text-xs border transition-all ${
                currentIdx === 0
                  ? "bg-[#181818] text-slate-700 border-[#222] cursor-not-allowed"
                  : "bg-[#121212] text-slate-200 border-[#222] hover:bg-[#181818]"
              }`}
            >
              Back
            </button>

            {currentIdx < activeExam.questions.length - 1 ? (
              <button
                onClick={() => setCurrentIdx((p) => p + 1)}
                className="flex-1 py-3 bg-[#C5A059] hover:bg-[#D4B26F] text-black font-bold text-xs rounded-xl shadow-md active:scale-95 transition-all text-center"
              >
                Next Item
              </button>
            ) : (
              <button
                onClick={submitExamWithConfirmation}
                className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-750 text-white font-bold text-xs rounded-xl shadow-md active:scale-95 transition-all text-center"
              >
                Finish Script
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
