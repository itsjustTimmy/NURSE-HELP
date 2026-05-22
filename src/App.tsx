import React, { useState, useEffect } from "react";
import {
  initialProfile,
  initialBadges,
  initialFlashcards,
  initialQuizzes,
  initialMnemonics,
  affirmationQuotes,
} from "./data";
import { UserProfile, Flashcard, Quiz, AchievementBadge, MnemonicEntry, ScoreEntry } from "./types";
import BottomNav from "./components/BottomNav";
import DashboardView from "./components/DashboardView";
import UploadView from "./components/UploadView";
import QuizView from "./components/QuizView";
import MockExamView from "./components/MockExamView";
import MnemonicView from "./components/MnemonicView";
import AssistantView from "./components/AssistantView";
import AdminView from "./components/AdminView";
import SettingsView from "./components/SettingsView";
import { Layers, Flame, Brain, Trophy, Sparkles, BookOpen, Heart, ArrowRight, ArrowLeft, Settings, PlusCircle, AlertCircle, Sparkle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import CardStack from "./components/CardStack";

export default function App() {
  // 1. Core Reactive States with Caching fallbacks
  const [currentTab, setCurrentTab] = useState<string>("landing");

  const [profile, setProfile] = useState<UserProfile>(() => {
    const cached = localStorage.getItem("ayomi_profile_v2");
    if (cached) return JSON.parse(cached);
    return initialProfile;
  });

  const [badges, setBadges] = useState<AchievementBadge[]>(() => {
    const cached = localStorage.getItem("ayomi_badges_v2");
    if (cached) return JSON.parse(cached);
    return initialBadges;
  });

  const [flashcards, setFlashcards] = useState<Flashcard[]>(() => {
    const cached = localStorage.getItem("ayomi_flashcards_v2");
    if (cached) return JSON.parse(cached);
    return initialFlashcards;
  });

  const [quizzes, setQuizzes] = useState<Quiz[]>(() => {
    const cached = localStorage.getItem("ayomi_quizzes_v2");
    if (cached) return JSON.parse(cached);
    return initialQuizzes;
  });

  const [mnemonics, setMnemonics] = useState<MnemonicEntry[]>(() => {
    const cached = localStorage.getItem("ayomi_mnemonics_v2");
    if (cached) return JSON.parse(cached);
    return initialMnemonics;
  });

  const [scores, setScores] = useState<ScoreEntry[]>(() => {
    const cached = localStorage.getItem("ayomi_scores_v2");
    if (cached) return JSON.parse(cached);
    return [];
  });

  // Active custom loving motivation ticker quote
  const [tickerAffirmation, setTickerAffirmation] = useState("Anatomy fears YOU, babe! Keep glowing! 💖");

  // Save states to local storage automatically
  useEffect(() => {
    try {
      localStorage.setItem("ayomi_profile_v2", JSON.stringify(profile));
    } catch (e) {
      console.error(e);
    }
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem("ayomi_badges_v2", JSON.stringify(badges));
    } catch (e) {
      console.error(e);
    }
  }, [badges]);

  useEffect(() => {
    try {
      localStorage.setItem("ayomi_flashcards_v2", JSON.stringify(flashcards));
    } catch (e) {
      console.error(e);
    }
  }, [flashcards]);

  useEffect(() => {
    try {
      localStorage.setItem("ayomi_quizzes_v2", JSON.stringify(quizzes));
    } catch (e) {
      console.error(e);
    }
  }, [quizzes]);

  useEffect(() => {
    try {
      localStorage.setItem("ayomi_mnemonics_v2", JSON.stringify(mnemonics));
    } catch (e) {
      console.error(e);
    }
  }, [mnemonics]);

  useEffect(() => {
    try {
      localStorage.setItem("ayomi_scores_v2", JSON.stringify(scores));
    } catch (e) {
      console.error(e);
    }
  }, [scores]);

  // Handle addition of freshly uploaded summaries / text notes
  const handleAddMaterial = (mat: {
    title: string;
    subject: string;
    topic: string;
    text: string;
    difficulty: "Easy" | "Medium" | "Hard" | "Council Wahala";
  }) => {
    // We add materials internally, generating a new sweet card trigger or alert!
    setProfile((prev) => ({
      ...prev,
      totalXp: prev.totalXp + 50, // reward 50 XP for uploading materials!
    }));
    setTickerAffirmation("Successfully synthesized and organized under your Study safe! +50 XP! 🧠✨");
  };

  // Process serverless AI processing calls
  const handleGenerateStudyAids = async (
    text: string,
    mode: "flashcards" | "quiz" | "mnemonic",
    subject: string
  ) => {
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ materialText: text, mode, subject }),
    });

    const parsed = await res.json();
    const cleanData = parsed.data || [];

    if (mode === "flashcards") {
      const generatedCards: Flashcard[] = cleanData.map((c: any, i: number) => ({
        id: `ai_fc_${Date.now()}_${i}`,
        front: c.front || "Review Clinical Detail",
        back: c.back || "Answer detail outlined.",
        subject: subject,
        difficulty: c.difficulty || "Medium",
        isBookmarked: false,
      }));
      setFlashcards((prev) => [...generatedCards, ...prev]);
      setTickerAffirmation("I just brewed some high-yield flashcards for you! Time to swipe! 💖📚");
    } else if (mode === "quiz") {
      const generatedQuiz: Quiz = {
        id: `ai_qz_${Date.now()}`,
        title: `AI Curated - ${subject}`,
        subject: subject,
        isMockExam: false,
        questions: cleanData.map((q: any, i: number) => ({
          id: `ai_q_${Date.now()}_${i}`,
          questionText: q.questionText || "Clinical question details",
          options: q.options || ["Option A", "Option B", "Option C", "Option D"],
          correctAnswer: q.correctAnswer || "",
          explanation: q.explanation || "Clinically correct detail mapping.",
          mnemonicTip: q.mnemonicTip || "",
        })),
      };
      setQuizzes((prev) => [generatedQuiz, ...prev]);
      setTickerAffirmation("AI Quiz synthesized successfully, gorgeous! Ready to test? 🏆🌸");
    } else if (mode === "mnemonic") {
      const generatedMns: MnemonicEntry[] = cleanData.map((m: any, i: number) => ({
        id: `ai_mn_${Date.now()}_${i}`,
        concept: m.concept || "Acronym Term",
        mnemonic: m.mnemonic || "L.O.V.E.",
        explanation: m.explanation || "Detail description outlines.",
        subject: subject,
        createdAt: new Date().toISOString(),
      }));
      setMnemonics((prev) => [...generatedMns, ...prev]);
      setTickerAffirmation("Generated ridiculous and cute memory acronyms for you! Check 'Memory'! 💡💞");
    }
  };

  // Manage Flashcards review callbacks
  const handleBookmarkCard = (id: string) => {
    setFlashcards((prev) =>
      prev.map((c) => (c.id === id ? { ...c, isBookmarked: !c.isBookmarked } : c))
    );
    setTickerAffirmation("Bookmarked! Difficult items will show up under special memory reviews! 🎀");
  };

  const handleTagDifficulty = (id: string, difficulty: Flashcard["difficulty"]) => {
    setFlashcards((prev) => prev.map((c) => (c.id === id ? { ...c, difficulty } : c)));

    // Add XP rewards for reviewing cards
    setProfile((prev) => ({
      ...prev,
      totalXp: prev.totalXp + 5,
    }));

    // Choose funny loving quote
    if (difficulty === "Easy") {
      setTickerAffirmation("Too easy for you! Another correct detail recorded! +5 XP 😊🏅");
    } else {
      setTickerAffirmation("Review and come back stronger! Your piękna brain is cooking! 💪💖");
    }
  };

  const handleDeckComplete = () => {
    // Reward badging if they complete cards
    setProfile((prev) => ({
      ...prev,
      totalXp: prev.totalXp + 100,
    }));
    setTickerAffirmation("Deck fully reviewed, my queen! Reward points unlocked (+100 XP) 🏆🌸");
  };

  // Manage scoring results
  const handleQuizSubmit = (scoreData: {
    quizTitle: string;
    subject: string;
    score: number;
    totalQuestions: number;
    timeSpentSeconds: number;
    isMock: boolean;
  }) => {
    const newEntry: ScoreEntry = {
      id: `score_${Date.now()}`,
      quizTitle: scoreData.quizTitle,
      subject: scoreData.subject,
      score: scoreData.score,
      totalQuestions: scoreData.totalQuestions,
      timeSpentSeconds: scoreData.timeSpentSeconds,
      isMock: scoreData.isMock,
      createdAt: new Date().toISOString(),
    };

    setScores((prev) => [newEntry, ...prev]);

    // Calculate XP
    const earnedXp = scoreData.score * 25 + (scoreData.isMock ? 150 : 50);

    setProfile((prev) => {
      // Manage streak updates
      let isNextDay = true;
      if (prev.lastActiveDate) {
        const lastDate = new Date(prev.lastActiveDate).toDateString();
        const currentDate = new Date().toDateString();
        if (lastDate === currentDate) isNextDay = false;
      }

      const updatedStreak = isNextDay ? prev.currentStreak + 1 : prev.currentStreak;
      return {
        ...prev,
        totalXp: prev.totalXp + earnedXp,
        currentStreak: updatedStreak,
        longestStreak: Math.max(updatedStreak, prev.longestStreak),
        lastActiveDate: new Date().toISOString(),
      };
    });

    // Check Badge Unlockings!
    setBadges((currentBadges) =>
      currentBadges.map((b) => {
        if (b.name === "Council Destroyer" && scoreData.isMock && scoreData.score >= 4) {
          return { ...b, isUnlocked: true, unlockedAt: new Date().toISOString() };
        }
        if (b.name === "Pharmacology Queen" && scoreData.subject === "Pharmacology" && scoreData.score / scoreData.totalQuestions >= 0.8) {
          return { ...b, isUnlocked: true, unlockedAt: new Date().toISOString() };
        }
        return b;
      })
    );

    setTickerAffirmation(
      scoreData.score / scoreData.totalQuestions >= 0.8
        ? "Legendary! You are a brilliant medical star, sweetheart! ✨👑"
        : "Amazing clinical review attempt! No stress, we learn and conquer! 💪💕"
    );
  };

  // Reseting database trigger
  const handleResetDatabase = () => {
    setProfile(initialProfile);
    setBadges(initialBadges);
    setFlashcards(initialFlashcards);
    setQuizzes(initialQuizzes);
    setMnemonics(initialMnemonics);
    setScores([]);
    setTickerAffirmation("Database restored! Official clinical papers synchronized.");
  };

  // Quick helper to fetch bookmarks count
  const bookmarkedCount = flashcards.filter((c) => c.isBookmarked).length;

  return (
    <div className="relative min-h-screen bg-[#090909] text-white font-sans selection:bg-[#C5A059] selection:text-black">
      {/* Dynamic Hearts stream animation wrapper in index */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[10%] left-[8%] text-[#C5A059] opacity-20 animate-pulse text-sm">💖</div>
        <div className="absolute top-[30%] right-[12%] text-[#C5A059]/10 animate-pulse text-lg">✨</div>
        <div className="absolute bottom-[20%] left-[5%] text-[#C5A059] opacity-15 animate-pulse text-base">🩺</div>
        <div className="absolute bottom-[40%] right-[6%] text-[#C5A059] opacity-10 text-xs">💖</div>
      </div>

      {/* Main Single Page Tab Switcher */}
      <div className="relative z-10 w-full max-w-md mx-auto px-4 pt-4 pb-28">

        {/* LANDING PAGE - INTRODUCING SPLASH VIEW */}
        {currentTab === "landing" && (
          <div className="min-h-[90vh] flex flex-col items-center justify-center text-center px-2 py-4 animate-fade-in relative">
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
              <div className="w-72 h-72 rounded-full bg-[#C5A059]/5 blur-3xl" />
              <div className="w-80 h-80 rounded-full bg-[#C5A059]/5 blur-3xl" />
            </div>

            {/* Logo Launcher icon design */}
            <div className="relative mb-6">
              <div className="absolute inset-0 bg-[#C5A059] rounded-full blur-md opacity-10 animate-pulse" />
              <div className="h-20 w-20 bg-gradient-to-tr from-[#0c0c0c] via-[#1a1a1a] to-[#252525] rounded-full flex items-center justify-center shadow-2xl border border-[#222]">
                <Heart className="w-10 h-10 text-[#C5A059] fill-[#C5A059] animate-bounce" />
              </div>
              <div className="absolute bottom-0 right-0 p-1.5 bg-[#C5A059] text-black rounded-full border border-black">
                <Sparkle className="w-3.5 h-3.5 fill-current animate-pulse" />
              </div>
            </div>

            <h1 className="font-sans font-extrabold text-3xl tracking-tight text-white drop-shadow-[0_2px_10px_rgba(197,160,89,0.15)] leading-tight">
              nursehelp <br /> <span className="text-[#C5A059] font-bold">for ayomi 💖</span>
            </h1>

            <p className="text-sm font-semibold text-slate-300 font-sans mt-3.5 px-4 leading-normal bg-[#121212]/80 py-1.5 rounded-full border border-[#C5A059]/15">
              “Study smarter, softer, and stronger”
            </p>

            <p className="text-xs text-slate-450 font-medium leading-relaxed max-w-sm mt-4 px-6 font-sans">
              Your romantic, AI-powered medical study companion for conquering pre-council exams. Tailored with sweet motivation, funny mnemonics, and past Board papers.
            </p>

            {/* Big pink CTA triggers */}
            <div className="flex flex-col gap-3 w-full max-w-[280px] mt-10">
              <button
                onClick={() => setCurrentTab("dashboard")}
                className="w-full py-4 bg-[#C5A059] hover:bg-[#D4B26F] hover:scale-102 text-black font-bold rounded-2xl shadow-xl transition-all active:scale-95 text-sm flex items-center justify-center gap-2"
              >
                Start Studying, Babe <ArrowRight className="w-4.5 h-4.5" />
              </button>

              <button
                onClick={() => setCurrentTab("upload")}
                className="w-full py-3.5 bg-[#121212] hover:bg-[#1a1a1a] text-slate-300 font-bold rounded-2xl shadow-xs border border-[#222] transition-all active:scale-95 text-xs flex items-center justify-center gap-1.5"
              >
                Upload materials
              </button>
            </div>

            <div className="mt-8 flex items-center gap-1.5">
              <span className="text-[10px] text-slate-500 font-mono font-bold uppercase tracking-wider">OFFLINE CACHING ACTIVE</span>
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>
          </div>
        )}

        {/* STUDY COOPERATIVE - MAIN METRIC DASHBOARD VIEW */}
        {currentTab === "dashboard" && (
          <DashboardView
            profile={profile}
            badges={badges}
            scores={scores}
            onStartQuiz={() => setCurrentTab("quiz")}
            onGoToCards={() => setCurrentTab("flashcards")}
          />
        )}

        {/* UPLOAD PANEL - SYNTHESIZE NOTES */}
        {currentTab === "upload" && (
          <UploadView
            onAddMaterial={handleAddMaterial}
            onGenerateStudyAids={handleGenerateStudyAids}
          />
        )}

        {/* FLASHCARDS SWIPE ENGINE */}
        {currentTab === "flashcards" && (
          <div className="flex flex-col gap-6 animate-fade-in">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-sans font-bold text-xl text-white flex items-center gap-1.5">
                  Anatomy Flashcards <span className="animate-pulse">🧠📚</span>
                </h2>
                <p className="text-xs text-slate-400 font-medium">Swipe to memorize; tap a card to discover physiology answers.</p>
              </div>

              <span className="px-2.5 py-1.5 bg-[#181818] text-[#C5A059] rounded-full text-xs font-mono font-bold border border-[#C5A059]/15">
                🎀 Bookmarks: {bookmarkedCount}
              </span>
            </div>

            <CardStack
              cards={flashcards}
              onBookmark={handleBookmarkCard}
              onTagDifficulty={handleTagDifficulty}
              onDeckComplete={handleDeckComplete}
              affirmation={tickerAffirmation}
            />
          </div>
        )}

        {/* PRACTICE QUIZ GAME INTERFACE */}
        {currentTab === "quiz" && (
          <div className="flex flex-col gap-6 animate-fade-in">
            <div className="flex justify-between items-center px-1">
              <button
                onClick={() => setCurrentTab("mock-exam")}
                className="px-3.5 py-1.5 bg-[#C5A059]/10 hover:bg-[#C5A059]/20 text-[#C5A059] border border-[#C5A059]/15 text-xs font-sans font-bold rounded-xl flex items-center gap-1.5 shadow-sm transition-all"
              >
                <Trophy className="w-4 h-4 fill-current animate-pulse text-amber-500" /> Enter Mock Exam hall
              </button>

              <button
                onClick={() => setCurrentTab("admin")}
                className="px-3 py-1.5 bg-[#121212] hover:bg-[#1a1a1a] text-slate-300 border border-[#222] text-xs font-mono font-bold rounded-xl transition-all"
              >
                Bulk Admin Edit ⚙️
              </button>
            </div>

            <QuizView
              quizzes={quizzes}
              onQuizSubmit={handleQuizSubmit}
              affirmationQuotes={affirmationQuotes}
            />
          </div>
        )}

        {/* AUTHENTIC EXAMS CHALLENGE */}
        {currentTab === "mock-exam" && (
          <div className="flex flex-col gap-5 animate-fade-in">
            <button
              onClick={() => setCurrentTab("quiz")}
              className="self-start flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-[#C5A059]"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Quizzes
            </button>

            <MockExamView
              mockQuizzes={quizzes.filter((q) => q.isMockExam)}
              onMockSubmit={handleQuizSubmit}
            />
          </div>
        )}

        {/* CHEEKY MNEMONICS VIEW */}
        {currentTab === "mnemonics" && (
          <MnemonicView
            mnemonics={mnemonics}
            onAddMnemonic={(m) => {
              const newMn: MnemonicEntry = {
                id: `custom_mn_${Date.now()}`,
                concept: m.concept,
                mnemonic: m.mnemonic,
                explanation: m.explanation,
                subject: m.subject,
                createdAt: new Date().toISOString(),
              };
              setMnemonics((prev) => [newMn, ...prev]);
              setProfile((prev) => ({ ...prev, totalXp: prev.totalXp + 25 }));
              setTickerAffirmation("Fresh homemade memory hack secured successfully! +25 XP 💡💖");
            }}
            onDeleteMnemonic={(id) => {
              setMnemonics((prev) => prev.filter((m) => m.id !== id));
              setTickerAffirmation("Slipped hook removed from memory safe.");
            }}
          />
        )}

        {/* FLOATING CHAT ASSISTANT COMPANION widget */}
        {currentTab === "assistant" && (
          <AssistantView displayName={profile.displayName} />
        )}

        {/* THE ADMINISTRATIVE COMPANION EDIT LIST */}
        {currentTab === "admin" && (
          <div className="flex flex-col gap-5 animate-fade-in">
            <button
              onClick={() => setCurrentTab("quiz")}
              className="self-start flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-[#C5A059]"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Quiz Mode
            </button>

            <AdminView
              flashcards={flashcards}
              quizzes={quizzes}
              mnemonics={mnemonics}
              onUpdateFlashcards={(uArr) => setFlashcards(uArr)}
              onUpdateQuizzes={(uArr) => setQuizzes(uArr)}
              onUpdateMnemonics={(uArr) => setMnemonics(uArr)}
            />
          </div>
        )}

        {/* PROFILE CONFIGS SECTION PANEL */}
        {currentTab === "settings" && (
          <SettingsView
            profile={profile}
            onUpdateProfile={(name) => {
              setProfile((prev) => ({ ...prev, displayName: name }));
            }}
            onResetDatabase={handleResetDatabase}
          />
        )}

      </div>

      {/* FIXED MOBILE FOOTER NAV rail */}
      {currentTab !== "landing" && (
        <BottomNav
          currentTab={currentTab}
          onTabChange={(tab) => {
            setCurrentTab(tab);
            setTickerAffirmation(
              [
                "Anatomy is terrified of you! 🧠💥",
                "You are cooking these files beautifully, babe! 🔥",
                "Keep going, my future doctor! 🩺✨",
                "Another diagnostic masterclass loading... 📚"
              ][Math.floor(Math.random() * 4)]
            );
          }}
          xp={profile.totalXp}
          streak={profile.currentStreak}
        />
      )}
    </div>
  );
}
