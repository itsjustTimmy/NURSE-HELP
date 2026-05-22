import React, { useState, useEffect } from "react";
import { Quiz, QuizQuestion } from "../types";
import { Trophy, HelpCircle, ArrowRight, Timer, AlertCircle, RefreshCw, Star, Heart } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Sparkles from "./Sparkles";

interface QuizViewProps {
  quizzes: Quiz[];
  onQuizSubmit: (score: {
    quizTitle: string;
    subject: string;
    score: number;
    totalQuestions: number;
    timeSpentSeconds: number;
    isMock: boolean;
  }) => void;
  affirmationQuotes: { correct: string[]; incorrect: string[] };
}

export default function QuizView({ quizzes, onQuizSubmit, affirmationQuotes }: QuizViewProps) {
  const [selectedQuiz, setSelectedQuiz] = useState<Quiz | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [scoreCoins, setScoreCoins] = useState(0);
  const [timeSpent, setTimeSpent] = useState(0);
  const [isTimed, setIsTimed] = useState(true);
  const [sparkleTrigger, setSparkleTrigger] = useState(0);
  
  // Affirmation popups
  const [affirmationText, setAffirmationText] = useState("");
  const [affirmationStyle, setAffirmationStyle] = useState<"correct" | "incorrect" | null>(null);

  // Filter out quizzes designated as mocks
  const listableQuizzes = quizzes.filter((q) => !q.isMockExam);

  // Timer loop
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (selectedQuiz && !isAnswerSubmitted && isTimed) {
      timer = setInterval(() => {
        setTimeSpent((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [selectedQuiz, isAnswerSubmitted, isTimed]);

  const startQuiz = (quiz: Quiz) => {
    setSelectedQuiz(quiz);
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    setScoreCoins(0);
    setTimeSpent(0);
    setAffirmationText("");
    setAffirmationStyle(null);
  };

  const handleOptionSelect = (opt: string) => {
    if (isAnswerSubmitted) return;
    setSelectedOption(opt);
  };

  const submitAnswer = () => {
    if (!selectedOption || !selectedQuiz) return;

    const question = selectedQuiz.questions[currentQuestionIndex];
    const isCorrect = selectedOption === question.correctAnswer;

    setIsAnswerSubmitted(true);
    
    // Choose loving affirmation based on correct/wrong
    if (isCorrect) {
      setScoreCoins((prev) => prev + 1);
      const list = affirmationQuotes.correct;
      setAffirmationText(list[Math.floor(Math.random() * list.length)]);
      setAffirmationStyle("correct");
      setSparkleTrigger((prev) => prev + 1);
    } else {
      const list = affirmationQuotes.incorrect;
      setAffirmationText(list[Math.floor(Math.random() * list.length)]);
      setAffirmationStyle("incorrect");
    }
  };

  const nextQuestion = () => {
    if (!selectedQuiz) return;
    
    setAffirmationText("");
    setAffirmationStyle(null);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);

    if (currentQuestionIndex < selectedQuiz.questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      // Complete quiz
      onQuizSubmit({
        quizTitle: selectedQuiz.title,
        subject: selectedQuiz.subject,
        score: scoreCoins,
        totalQuestions: selectedQuiz.questions.length,
        timeSpentSeconds: timeSpent,
        isMock: false
      });
      setSelectedQuiz(null);
    }
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <div className="flex flex-col gap-6 animate-fade-in pb-8 relative">
      <Sparkles trigger={sparkleTrigger} />

      {!selectedQuiz ? (
        // SELECTING A Practice quiz Deck
        <div className="flex flex-col gap-5">
          <div>
            <h2 className="font-display font-bold text-xl text-slate-800 flex items-center gap-1.5">
              Practice Quizzes <span className="animate-pulse">🏆🌸</span>
            </h2>
            <p className="text-xs text-slate-500 font-medium">Test your nursing knowledge with instant sweet affirmations.</p>
          </div>

          <div className="flex justify-end gap-2 px-1">
            <button
              onClick={() => setIsTimed(true)}
              className={`px-3 py-1 rounded-xl text-[10px] font-bold border transition-all ${
                isTimed
                  ? "bg-[#C5A059] border-[#C5A059] text-black"
                  : "bg-[#111] border-[#222] text-slate-400"
              }`}
            >
              Timed Mode ⏱️
            </button>
            <button
              onClick={() => setIsTimed(false)}
              className={`px-3 py-1 rounded-xl text-[10px] font-bold border transition-all ${
                !isTimed
                  ? "bg-[#C5A059] border-[#C5A059] text-black"
                  : "bg-[#111] border-[#222] text-slate-400"
              }`}
            >
              Zen Mode 🌸
            </button>
          </div>

          {listableQuizzes.length === 0 ? (
            <div className="p-8 text-center glass-panel rounded-3xl">
              <AlertCircle className="w-10 h-10 text-pink-primary animate-bounce mx-auto mb-3" />
              <p className="font-display font-bold text-sm text-slate-700">No custom quizzes generated yet, darling!</p>
              <p className="text-[10px] text-slate-400 mt-1">Pop onto the Upload section to create customized quizzes using AI, or manual notes!</p>
            </div>
          ) : (
            <div className="flex flex-col gap-3.5">
              {listableQuizzes.map((q) => (
                <div
                  key={q.id}
                  className="bg-[#121212] hover:bg-[#1a1a1a] cursor-pointer p-5 rounded-3xl border border-[#222] shadow-md flex flex-col gap-3 transition-all active:scale-98 group"
                  onClick={() => startQuiz(q)}
                >
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 bg-[#1c1c1c] text-[#C5A059] font-sans text-[10px] font-bold rounded-full border border-[#C5A059]/15">
                      {q.subject}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400 font-bold uppercase">{q.questions.length} Questions</span>
                  </div>

                  <div>
                    <h3 className="font-sans font-bold text-sm text-white group-hover:text-[#C5A059] transition-colors">{q.title}</h3>
                    <p className="text-[10px] text-slate-400 mt-1 leading-normal italic">
                      "Let's tackle this, Ayomi! You are literally built for nursing! 💖"
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-xs font-mono font-semibold pt-1 text-[#C5A059]">
                    <span className="flex items-center gap-1">
                      <Timer className="w-3.5 h-3.5" /> {q.durationMinutes || 10} Mins
                    </span>
                    <span className="flex items-center gap-1 text-[#C5A059] tracking-wider uppercase text-[10px]">
                      Master Deck <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        // ACTIVE QUIZ INTERFACE
        <div className="flex flex-col gap-5">
          {/* Header Progress Bar */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between px-1">
              <button
                onClick={() => setSelectedQuiz(null)}
                className="text-xs font-semibold text-slate-400 hover:text-[#ff4d6d]"
              >
                Quit Quiz 🥺
              </button>
              
              {isTimed && (
                <div className="flex items-center gap-1.5 px-3 py-1 bg-amber-50 rounded-full border border-amber-200 text-xs font-mono font-bold text-amber-600">
                  <Timer className="w-3.5 h-3.5" /> {formatTimer(timeSpent)}
                </div>
              )}
            </div>

            <div className="flex justify-between items-center text-xs font-mono font-bold text-slate-500 mt-1">
              <span>Question {currentQuestionIndex + 1} of {selectedQuiz.questions.length}</span>
              <span className="text-pink-primary">Score: {scoreCoins}/{selectedQuiz.questions.length}</span>
            </div>

            <div className="h-2 w-full bg-[#222] rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#C5A059] to-[#D4B26F] transition-all duration-300"
                style={{ width: `${((currentQuestionIndex + 1) / selectedQuiz.questions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Active Question Panel */}
          <div className="bg-[#121212] rounded-3xl p-5 border border-[#222] shadow-2xl">
            <div className="flex items-center gap-2 mb-3">
              <HelpCircle className="w-4 h-4 text-[#C5A059]" />
              <span className="text-[9px] font-mono font-bold tracking-widest text-[#C5A059] uppercase">MCQ PROMPT</span>
            </div>
            <p className="font-sans font-medium text-white text-sm leading-relaxed">
              {selectedQuiz.questions[currentQuestionIndex].questionText}
            </p>
          </div>

          {/* Answer Options */}
          <div className="flex flex-col gap-2.5">
            {selectedQuiz.questions[currentQuestionIndex].options.map((opt, idx) => {
              const letter = ["A", "B", "C", "D"][idx];
              const isSelected = selectedOption === opt;
              
              // Calculate styling for states (Correct/Incorrect highlighting)
              let optStyle = "bg-[#121212] border-[#222] text-slate-200 hover:bg-[#1a1a1a]";
              if (isSelected) {
                optStyle = "bg-[#1c1c1c] border-[#C5A059] text-white scale-101";
              }
              
              if (isAnswerSubmitted) {
                const question = selectedQuiz.questions[currentQuestionIndex];
                const isCorrectOption = opt === question.correctAnswer;
                if (isCorrectOption) {
                  optStyle = "bg-emerald-950/20 border-emerald-900 text-emerald-300 font-bold scale-101";
                } else if (isSelected && !isCorrectOption) {
                  optStyle = "bg-rose-950/20 border-rose-900 text-rose-300";
                }
              }

              return (
                <button
                  key={opt}
                  onClick={() => handleOptionSelect(opt)}
                  disabled={isAnswerSubmitted}
                  className={`w-full p-4 rounded-2xl border text-left text-xs leading-relaxed transition-all flex items-center gap-3 ${optStyle}`}
                >
                  <span className="h-6 w-6 font-mono font-bold text-xs rounded-lg bg-[#222] border border-[#333] text-[#C5A059] flex items-center justify-center shrink-0">
                    {letter}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          {/* Lower interactive section: Submit vs Next */}
          <div className="mt-4 flex flex-col gap-4">
            {!isAnswerSubmitted ? (
              <button
                onClick={submitAnswer}
                disabled={!selectedOption}
                className={`w-full py-3.5 rounded-2xl font-semibold flex items-center justify-center gap-2 text-sm shadow-md transition-all ${
                  selectedOption
                    ? "bg-gradient-to-r from-[#C5A059] to-[#D4B26F] text-black hover:scale-102 active:scale-98"
                    : "bg-[#222] text-slate-500 cursor-not-allowed border border-[#333]"
                }`}
              >
                Submit Answer, Babe 💖
              </button>
            ) : (
              <button
                onClick={nextQuestion}
                className="w-full py-3.5 bg-[#C5A059] hover:bg-[#D4B26F] text-black rounded-2xl font-semibold flex items-center justify-center gap-2 text-sm shadow-md hover:scale-102 active:scale-98 transition-all"
              >
                {currentQuestionIndex < selectedQuiz.questions.length - 1 ? (
                  <>Next Question <ArrowRight className="w-4 h-4" /></>
                ) : (
                  <>Complete Practice Quiz 🏆</>
                )}
              </button>
            )}

            {/* Affirmation pop elements */}
            <AnimatePresence>
              {affirmationText && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className={`p-4 rounded-2xl border text-center relative overflow-hidden ${
                    affirmationStyle === "correct"
                      ? "bg-emerald-950/20 border-emerald-900 text-emerald-300"
                      : "bg-[#141414] border-[#222] text-slate-200"
                  }`}
                >
                  <p className="text-xs font-bold leading-relaxed">{affirmationText}</p>
                  
                  {/* Detailed physiological explanation */}
                  <p className="text-[10px] mt-2 text-slate-400 leading-normal border-t border-dotted border-[#333] pt-2 text-left">
                    <span className="font-bold text-[#C5A059]">Physiology Tip:</span> {selectedQuiz.questions[currentQuestionIndex].explanation}
                  </p>

                  {/* Optional mnemonic helpful tip */}
                  {selectedQuiz.questions[currentQuestionIndex].mnemonicTip && (
                    <p className="text-[9.5px] mt-1.5 text-[#C5A059] font-semibold font-display text-left">
                      🌈 Mnemonic: {selectedQuiz.questions[currentQuestionIndex].mnemonicTip}
                    </p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}
    </div>
  );
}
