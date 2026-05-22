import React, { useState } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform } from "motion/react";
import { Flashcard } from "../types";
import { Bookmark, BookmarkCheck, RotateCcw, Volume2, Sparkles, AlertCircle } from "lucide-react";

interface CardStackProps {
  cards: Flashcard[];
  onBookmark: (id: string) => void;
  onTagDifficulty: (id: string, difficulty: Flashcard["difficulty"]) => void;
  onDeckComplete: () => void;
  affirmation: string;
}

export default function CardStack({
  cards,
  onBookmark,
  onTagDifficulty,
  onDeckComplete,
  affirmation,
}: CardStackProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [swipeCount, setSwipeCount] = useState(0);

  const activeCard = cards[currentIndex];

  // Motion values for swiping mechanics
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-150, 150], [-15, 15]);
  const opacity = useTransform(x, [-150, -100, 0, 100, 150], [0.5, 1, 1, 1, 0.5]);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const speakText = (e: React.MouseEvent, text: string) => {
    e.stopPropagation();
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1.1; // Cute high pitch
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleNext = (direction: "left" | "right") => {
    setIsFlipped(false);
    setTimeout(() => {
      if (currentIndex < cards.length - 1) {
        setCurrentIndex((prev) => prev + 1);
        setSwipeCount((prev) => prev + 1);
      } else {
        onDeckComplete();
      }
    }, 200);
  };

  const resetDeck = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setSwipeCount(0);
  };

  if (cards.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center glass-panel rounded-3xl min-h-[300px]">
        <AlertCircle className="w-12 h-12 text-pink-primary animate-bounce mb-4" />
        <p className="font-display font-bold text-lg text-slate-700">No cards in this deck yet, my beautiful student! 🥺</p>
        <p className="text-sm text-slate-500 mt-2">Upload some materials or paste notes to generate cards in a snap!</p>
      </div>
    );
  }

  // Calculate deck progress percentage
  const progressPercent = Math.round((currentIndex / cards.length) * 100);

  return (
    <div className="w-full flex flex-col items-center select-none">
      {/* Progress metrics */}
      <div className="w-full flex items-center justify-between mb-4 px-1">
        <span className="text-xs font-mono font-medium text-slate-500">
          Card {currentIndex + 1} of {cards.length}
        </span>
        <div className="flex-1 mx-4 h-2 bg-[#222] rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#C5A059] to-[#D4B26F] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <span className="text-xs font-mono font-bold text-pink-primary">
          {progressPercent}%
        </span>
      </div>

      <div className="relative w-full h-[400px] perspective-1000">
        <AnimatePresence mode="popLayout">
          {currentIndex < cards.length ? (
            <motion.div
              key={activeCard.id}
              style={{ x, rotate, opacity }}
              drag="x"
              dragConstraints={{ left: -150, right: 150 }}
              dragElastic={0.4}
              onDragEnd={(e, info) => {
                if (info.offset.x > 100) {
                  // Swiped right (Easy/Mastered)
                  onTagDifficulty(activeCard.id, "Easy");
                  handleNext("right");
                } else if (info.offset.x < -100) {
                  // Swiped left (Hard)
                  onTagDifficulty(activeCard.id, "Hard");
                  handleNext("left");
                }
              }}
              whileGrab={{ scale: 1.02 }}
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, scaleY: 0.8, rotate: -20, y: -20 }}
              transition={{ type: "spring", damping: 15 }}
              className="absolute w-full h-full cursor-grab active:cursor-grabbing"
            >
              <div
                onClick={handleFlip}
                className={`card-flip-container shadow-xl rounded-3xl ${
                  isFlipped ? "card-flipped" : ""
                }`}
              >
                {/* FRONT FACE */}
                <div className="card-face w-full h-full bg-[#121212] rounded-3xl p-6 flex flex-col justify-between shadow-2xl border border-[#222]">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 bg-[#1c1c1c] text-[#C5A059] font-sans text-xs font-semibold rounded-full border border-[#C5A059]/10">
                      {activeCard.subject}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onBookmark(activeCard.id);
                      }}
                      className="p-2 rounded-full hover:bg-white/5 transition-colors"
                    >
                      {activeCard.isBookmarked ? (
                        <BookmarkCheck className="w-5 h-5 text-[#C5A059] fill-[#C5A059]" />
                      ) : (
                        <Bookmark className="w-5 h-5 text-slate-500" />
                      )}
                    </button>
                  </div>

                  <div className="flex-1 flex flex-col items-center justify-center text-center my-4">
                    <p className="text-[10px] font-mono font-bold tracking-[0.2em] text-[#C5A059] mb-2">CLINICAL INQUIRY</p>
                    <p className="font-sans font-medium text-base leading-relaxed text-white">
                      {activeCard.front}
                    </p>
                  </div>

                  <div className="flex flex-col items-center gap-1">
                    <span className="text-xs text-slate-500 font-medium select-none">Tap to flip 🔑</span>
                    <span className="text-[10px] text-slate-600 font-mono">Drag Left (Hard) | Drag Right (Easy)</span>
                  </div>
                </div>

                {/* BACK FACE */}
                <div className="card-face card-face-back w-full h-full bg-[#121212] rounded-3xl p-6 flex flex-col justify-between shadow-2xl border border-[#222]">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-[#C5A059]">clinical explanation</span>
                    <button
                      type="button"
                      onClick={(e) => speakText(e, activeCard.back)}
                      className="p-2 rounded-full bg-[#222] hover:bg-[#333] text-[#C5A059] transition-all"
                      title="Listen"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex-1 flex flex-col items-center justify-center text-center my-4 overflow-y-auto px-1">
                    <p className="text-sm leading-relaxed text-slate-200 font-medium">
                      {activeCard.back}
                    </p>
                  </div>

                  <div className="flex flex-col items-center gap-3">
                    <div className="flex items-center gap-2 justify-center w-full">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onTagDifficulty(activeCard.id, "Easy");
                          handleNext("right");
                        }}
                        className="px-4 py-1.5 bg-emerald-950/20 hover:bg-emerald-950/40 text-emerald-400 border border-emerald-900/40 text-xs font-semibold rounded-full transition-all"
                      >
                        Easy 🥰
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onTagDifficulty(activeCard.id, "Medium");
                          handleNext("right");
                        }}
                        className="px-4 py-1.5 bg-amber-950/20 hover:bg-amber-950/40 text-amber-400 border border-amber-900/40 text-xs font-semibold rounded-full transition-all"
                      >
                        Medium 😊
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onTagDifficulty(activeCard.id, "Hard");
                          handleNext("left");
                        }}
                        className="px-4 py-1.5 bg-rose-950/20 hover:bg-rose-950/40 text-rose-400 border border-rose-900/40 text-xs font-semibold rounded-full transition-all"
                      >
                        Hard 🥺
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onTagDifficulty(activeCard.id, "Council Wahala");
                          handleNext("left");
                        }}
                        className="px-4 py-1.5 bg-indigo-950/20 hover:bg-indigo-950/40 text-indigo-400 border border-indigo-900/40 text-[10px] font-bold rounded-full transition-all"
                      >
                        Council 🚨
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
             <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-full h-full bg-[#111] rounded-3xl p-8 flex flex-col items-center justify-center text-center shadow-2xl border border-[#222]"
            >
              <Sparkles trigger={1} className="w-12 h-12 text-[#C5A059] mb-3" />
              <p className="font-sans font-semibold text-xl text-[#C5A059] mb-2 tracking-wide">Deck Fully Cooked! 😭🔥</p>
              <p className="text-sm text-slate-300 px-4 leading-relaxed mb-6">
                "{affirmation || "You took down every single card, babe! Your mind is basically a medical database. Council stands no chance!"}"
              </p>
              
              <button
                type="button"
                onClick={resetDeck}
                className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#C5A059] to-[#D4B26F] hover:from-[#D4B26F] hover:to-[#C5A059] text-black font-semibold rounded-full shadow-lg active:scale-95 transition-all text-sm mb-2"
              >
                <RotateCcw className="w-4 h-4" /> Study Again, Babe
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      {currentIndex < cards.length && (
        <div className="mt-8 px-4 py-3 bg-[#111] rounded-2xl border border-[#C5A059]/15 text-center max-w-sm w-full">
          <p className="text-xs text-[#C5A059] font-medium font-sans select-none italic text-center">
            "{affirmation}"
          </p>
        </div>
      )}
    </div>
  );
}
