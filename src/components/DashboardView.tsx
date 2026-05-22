import React from "react";
import { UserProfile, AchievementBadge, ScoreEntry } from "../types";
import { Brain, Flame, Trophy, Award, TrendingUp, Calendar, Zap, RefreshCw } from "lucide-react";

interface DashboardViewProps {
  profile: UserProfile;
  badges: AchievementBadge[];
  scores: ScoreEntry[];
  onStartQuiz: () => void;
  onGoToCards: () => void;
}

export default function DashboardView({
  profile,
  badges,
  scores,
  onStartQuiz,
  onGoToCards,
}: DashboardViewProps) {
  // Compute basic metrics
  const correctRate = scores.length
    ? Math.round(
        (scores.reduce((sum, s) => sum + s.score, 0) /
          scores.reduce((sum, s) => sum + s.totalQuestions, 0)) *
          100
      )
    : 0;

  const totalQuestionsDone = scores.reduce((sum, s) => sum + s.totalQuestions, 0);

  // Determine weak/strong subjects based on history
  const subjectPerformance: { [key: string]: { correct: number; total: number } } = {};
  scores.forEach((s) => {
    if (!subjectPerformance[s.subject]) {
      subjectPerformance[s.subject] = { correct: 0, total: 0 };
    }
    subjectPerformance[s.subject].correct += s.score;
    subjectPerformance[s.subject].total += s.totalQuestions;
  });

  const subjects = Object.entries(subjectPerformance).map(([subject, perf]) => ({
    subject,
    rate: Math.round((perf.correct / perf.total) * 100),
  }));

  const strongest = subjects.length
    ? [...subjects].sort((a, b) => b.rate - a.rate)[0]
    : { subject: "Anatomy & Physiology", rate: 85 };

  const weakest = subjects.length
    ? [...subjects].sort((a, b) => a.rate - b.rate)[0]
    : { subject: "Pharmacology", rate: 55 };

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      {/* Header section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl text-slate-800 flex items-center gap-1.5">
            Hey Ayomi! <span className="animate-pulse">💖</span>
          </h1>
          <p className="text-xs text-slate-500 font-medium">Ready to cook these examinations today? 🩺</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-[#141414] rounded-full border border-[#222]">
          <Flame className="w-4 h-4 text-[#C5A059] fill-[#C5A059] animate-bounce" />
          <span className="text-xs font-mono font-bold text-[#E5E5E5]">{profile.currentStreak} Day Streak!</span>
        </div>
      </div>

      {/* Hero Stats Card */}
      <div className="bg-gradient-to-br from-[#121212] via-[#1a1a1a] to-[#0A0A0A] text-white rounded-3xl p-5 border border-[#C5A059]/25 shadow-2xl relative overflow-hidden">
        <div className="absolute top-[-20%] right-[-10%] w-32 h-32 rounded-full bg-[#C5A059]/5 blur-xl" />
        
        <div className="relative z-10 flex flex-col gap-4">
          <div className="flex justify-between items-center bg-[#181818]/90 rounded-2xl p-3 border border-[#222]">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#C5A059] font-mono font-bold">Total XP Score</p>
              <p className="text-2xl font-light tracking-wide text-white font-sans mt-0.5">{profile.totalXp} XP</p>
            </div>
            <div className="h-10 w-10 bg-[#C5A059]/10 rounded-xl flex items-center justify-center border border-[#C5A059]/20">
              <Zap className="w-5 h-5 text-[#C5A059] fill-[#C5A059]/40" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="bg-[#141414]/90 rounded-2xl py-2 px-1 border border-[#222]">
              <p className="text-[9px] text-[#888] font-medium tracking-wider">ACCURACY</p>
              <p className="text-sm font-semibold mt-0.5 text-white">{correctRate ? `${correctRate}%` : "No run"}</p>
            </div>
            <div className="bg-[#141414]/90 rounded-2xl py-2 px-1 border border-[#222]">
              <p className="text-[9px] text-[#888] font-medium tracking-wider">SOLVED</p>
              <p className="text-sm font-semibold mt-0.5 text-white">{totalQuestionsDone} Qs</p>
            </div>
            <div className="bg-[#141414]/90 rounded-2xl py-2 px-1 border border-[#222]">
              <p className="text-[9px] text-[#888] font-medium tracking-wider">BADGES</p>
              <p className="text-sm font-semibold mt-0.5 text-white">{badges.filter(b => b.isUnlocked).length} Unlocked</p>
            </div>
          </div>
        </div>
      </div>

      {/* Fast study paths buttons */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={onGoToCards}
          className="p-4 bg-[#121212] hover:bg-[#1a1a1a] rounded-2xl border border-[#222] flex flex-col gap-2 text-left active:scale-98 transition-all group"
        >
          <div className="w-8 h-8 rounded-xl bg-[#222] flex items-center justify-center text-[#C5A059]">
            <Brain className="w-4 h-4" />
          </div>
          <span className="font-sans font-semibold text-xs text-[#E5E5E5] group-hover:text-[#C5A059] transition-colors">Review Cards</span>
          <span className="text-[10px] text-slate-400">Swipe & recall facts</span>
        </button>

        <button
          onClick={onStartQuiz}
          className="p-4 bg-[#121212] hover:bg-[#1a1a1a] rounded-2xl border border-[#222] flex flex-col gap-2 text-left active:scale-98 transition-all group"
        >
          <div className="w-8 h-8 rounded-xl bg-[#222] flex items-center justify-center text-[#C5A059]">
            <Trophy className="w-4 h-4" />
          </div>
          <span className="font-sans font-semibold text-xs text-[#E5E5E5] group-hover:text-[#C5A059] transition-colors">Try Daily Quiz</span>
          <span className="text-[10px] text-slate-400">Fast diagnostic metrics</span>
        </button>
      </div>

      {/* Weakest/Strongest section */}
      <div className="bg-[#111111] rounded-3xl p-5 border border-[#222] shadow-xs flex flex-col gap-4">
        <h3 className="font-sans font-semibold text-xs uppercase tracking-wider text-[#C5A059] flex items-center gap-1.5">
          <TrendingUp className="w-4 h-4 text-[#C5A059]" /> Diagnostics Breakdown
        </h3>

        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between p-3 bg-emerald-950/20 rounded-2xl border border-emerald-900/30">
            <div>
              <p className="text-[10px] text-green-400 font-bold font-mono uppercase tracking-wider">Strongest Subject 👑</p>
              <p className="text-xs font-semibold text-white mt-0.5">{strongest.subject}</p>
            </div>
            <span className="text-xs font-bold text-green-400 px-2 py-0.5 bg-emerald-950/40 rounded-md font-mono border border-emerald-900/40">{strongest.rate}%</span>
          </div>

          <div className="flex items-center justify-between p-3 bg-rose-950/20 rounded-2xl border border-rose-900/30">
            <div>
              <p className="text-[10px] text-rose-400 font-bold font-mono uppercase tracking-wider">Weakest Subject (Review Needed!) 🥺</p>
              <p className="text-xs font-semibold text-white mt-0.5">{weakest.subject}</p>
            </div>
            <span className="text-xs font-bold text-rose-400 px-2 py-0.5 bg-rose-950/40 rounded-md font-mono border border-rose-900/40">{weakest.rate}%</span>
          </div>
        </div>
      </div>

      {/* Study Achievements Badges (Horizontal Slider) */}
      <div className="flex flex-col gap-3">
        <h3 className="font-sans font-semibold text-xs uppercase tracking-widest text-[#C5A059] flex items-center gap-1.5 px-1">
          <Award className="w-4 h-4 text-[#C5A059]" /> Unlocked Badges ({badges.filter(b => b.isUnlocked).length}/{badges.length})
        </h3>

        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none px-1">
          {badges.map((b) => (
            <div
              key={b.id}
              className={`flex-none w-36 p-4 rounded-2xl border flex flex-col items-center text-center gap-2 transition-all ${
                b.isUnlocked
                  ? "bg-[#121212] border-[#C5A059]/20 shadow-lg text-white"
                  : "bg-[#0c0c0c] border-[#222] opacity-40 text-slate-500"
              }`}
            >
              <span className="text-2xl" style={{ animationDelay: b.isUnlocked ? "0.3s" : "0s" }}>
                {b.icon === "Brain" && "🧠"}
                {b.icon === "Pills" && "💊"}
                {b.icon === "Flame" && "🔥"}
                {b.icon === "ShieldAlert" && "🛡️"}
                {b.icon === "Layers" && "📚"}
              </span>
              <div>
                <p className="text-xs font-semibold text-white leading-tight">{b.name}</p>
                <p className="text-[10px] text-slate-400 mt-1 leading-snug">{b.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent History log */}
      <div className="bg-[#111111] rounded-3xl p-5 border border-[#222] shadow-md flex flex-col gap-3">
        <h3 className="font-sans font-semibold text-xs uppercase tracking-wider text-[#C5A059] flex items-center gap-1.5">
          <Calendar className="w-4 h-4 text-[#C5A059]" /> Recent Progress History
        </h3>

        {scores.length === 0 ? (
          <p className="text-xs text-slate-400 text-center py-4">No scores tracked yet, beauty! Try taking a quiz! ⏱️</p>
        ) : (
          <div className="flex flex-col gap-2.5 max-h-48 overflow-y-auto">
            {scores.map((log) => (
              <div key={log.id} className="flex justify-between items-center py-2.5 px-3 hover:bg-[#161616] rounded-xl transition-all border border-[#222]">
                <div>
                  <p className="text-xs font-semibold text-white truncate max-w-[200px]">{log.quizTitle}</p>
                  <p className="text-[9px] text-slate-500 font-mono mt-0.5">{new Date(log.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-mono font-bold text-[#C5A059]">{log.score}/{log.totalQuestions} Done</span>
                  <p className="text-[9px] text-slate-500 font-mono italic mt-0.5">{log.timeSpentSeconds}s spent</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Loving daily affirmation ticker bar */}
      <div className="p-3.5 bg-[#121212] rounded-2xl border border-[#C5A059]/15 text-center mb-4 shadow-inner">
        <p className="text-xs text-[#C5A059] font-medium font-sans tracking-wide italic">
          "Ayomi, you are literally built for nursing. Anatomy is terrified of you! 🩺💖"
        </p>
      </div>
    </div>
  );
}
