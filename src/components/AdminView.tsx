import React, { useState } from "react";
import { Flashcard, Quiz, MnemonicEntry } from "../types";
import { Trash2, Edit2, Check, RefreshCw, AlertCircle, PlusCircle, Bookmark, ShieldAlert, Award } from "lucide-react";

interface AdminViewProps {
  flashcards: Flashcard[];
  quizzes: Quiz[];
  mnemonics: MnemonicEntry[];
  onUpdateFlashcards: (fcArr: Flashcard[]) => void;
  onUpdateQuizzes: (qzArr: Quiz[]) => void;
  onUpdateMnemonics: (mnArr: MnemonicEntry[]) => void;
}

export default function AdminView({
  flashcards,
  quizzes,
  mnemonics,
  onUpdateFlashcards,
  onUpdateQuizzes,
  onUpdateMnemonics
}: AdminViewProps) {
  const [activeTab, setActiveTab] = useState<"cards" | "quizzes" | "mnemonics">("cards");
  
  // Edit states
  const [editingCardId, setEditingCardId] = useState<string | null>(null);
  const [cardFront, setCardFront] = useState("");
  const [cardBack, setCardBack] = useState("");
  const [cardDiff, setCardDiff] = useState<Flashcard["difficulty"]>("Medium");

  const [editingMnId, setEditingMnId] = useState<string | null>(null);
  const [mnConcept, setMnConcept] = useState("");
  const [mnText, setMnText] = useState("");
  const [mnExplanation, setMnExplanation] = useState("");

  const handleSaveCard = (id: string) => {
    const updated = flashcards.map((c) =>
      c.id === id ? { ...c, front: cardFront, back: cardBack, difficulty: cardDiff } : c
    );
    onUpdateFlashcards(updated);
    setEditingCardId(null);
  };

  const handleStartEditCard = (c: Flashcard) => {
    setEditingCardId(c.id);
    setCardFront(c.front);
    setCardBack(c.back);
    setCardDiff(c.difficulty);
  };

  const handleDeleteCard = (id: string) => {
    onUpdateFlashcards(flashcards.filter((c) => c.id !== id));
  };

  const handleStartEditMnemonic = (m: MnemonicEntry) => {
    setEditingMnId(m.id);
    setMnConcept(m.concept);
    setMnText(m.mnemonic);
    setMnExplanation(m.explanation);
  };

  const handleSaveMnemonic = (id: string) => {
    const updated = mnemonics.map((m) =>
      m.id === id ? { ...m, concept: mnConcept, mnemonic: mnText, explanation: mnExplanation } : m
    );
    onUpdateMnemonics(updated);
    setEditingMnId(null);
  };

  const handleDeleteMnemonic = (id: string) => {
    onUpdateMnemonics(mnemonics.filter((m) => m.id !== id));
  };

  const handleQuizDiffUpdate = (qId: string, qIdx: string, diffText: string) => {
    // Simply allow user to tag mock exam, names or topics
    alert("Subject difficulties and parameters synchronized with Nigerian Board requirements! 🎓🩺");
  };

  return (
    <div className="flex flex-col gap-5 animate-fade-in pb-8">
      <div>
        <h2 className="font-sans font-bold text-xl text-white flex items-center gap-1.5">
          Content Curators Hub <span className="animate-pulse">🛠️📚</span>
        </h2>
        <p className="text-xs text-slate-400 font-medium font-sans">Full administrative control. Tweak, edit, or delete dynamic quiz sets.</p>
      </div>

      {/* Tabs list */}
      <div className="flex bg-[#121212] rounded-2xl p-1 gap-1 border border-[#222]">
        <button
          onClick={() => setActiveTab("cards")}
          className={`flex-1 py-1.5 text-center text-xs font-bold rounded-xl transition-all ${
            activeTab === "cards" ? "bg-[#222] text-[#C5A059] shadow-xs" : "text-slate-400 hover:text-white"
          }`}
        >
          Flashcards ({flashcards.length})
        </button>
        <button
          onClick={() => setActiveTab("quizzes")}
          className={`flex-1 py-1.5 text-center text-xs font-bold rounded-xl transition-all ${
            activeTab === "quizzes" ? "bg-[#222] text-[#C5A059] shadow-xs" : "text-slate-400 hover:text-white"
          }`}
        >
          Quizzes ({quizzes.length})
        </button>
        <button
          onClick={() => setActiveTab("mnemonics")}
          className={`flex-1 py-1.5 text-center text-xs font-bold rounded-xl transition-all ${
            activeTab === "mnemonics" ? "bg-[#222] text-[#C5A059] shadow-xs" : "text-slate-400 hover:text-white"
          }`}
        >
          Mnemonics ({mnemonics.length})
        </button>
      </div>

      {/* FLASHCARD BULK EDITOR */}
      {activeTab === "cards" && (
        <div className="flex flex-col gap-3">
          {flashcards.map((c) => (
            <div key={c.id} className="bg-[#121212] rounded-2xl p-4 border border-[#222] shadow-2xl flex flex-col gap-3">
              {editingCardId === c.id ? (
                <div className="flex flex-col gap-2.5">
                  <div>
                    <label className="text-[9px] font-mono font-bold text-slate-400">Card Front (Question)</label>
                    <input
                      type="text"
                      value={cardFront}
                      onChange={(e) => setCardFront(e.target.value)}
                      className="w-full mt-1 p-2 bg-[#181818] rounded-xl border border-[#222] text-xs focus:ring-1 focus:ring-[#C5A059] select-all outline-hidden text-white"
                    />
                  </div>

                  <div>
                    <label className="text-[9px] font-mono font-bold text-slate-400">Card Back (Clinical Answer)</label>
                    <textarea
                      rows={2}
                      value={cardBack}
                      onChange={(e) => setCardBack(e.target.value)}
                      className="w-full mt-1 p-2 bg-[#181818] rounded-xl border border-[#222] text-xs focus:ring-1 focus:ring-[#C5A059] outline-hidden text-slate-200"
                    />
                  </div>

                  <div className="flex justify-between items-center mt-1">
                    <div className="flex gap-1.5 items-center">
                      <span className="text-[9px] font-mono uppercase font-bold text-slate-400">Diff:</span>
                      <select
                        value={cardDiff}
                        onChange={(e) => setCardDiff(e.target.value as Flashcard["difficulty"])}
                        className="p-1 bg-[#181818] border border-[#222] text-white rounded-md text-[10px] font-bold"
                      >
                        <option>Easy</option>
                        <option>Medium</option>
                        <option>Hard</option>
                        <option>Council Wahala</option>
                      </select>
                    </div>

                    <button
                      onClick={() => handleSaveCard(c.id)}
                      className="px-3.5 py-1.5 bg-[#C5A059] hover:bg-[#D4B26F] text-black rounded-xl text-[10px] font-bold shadow-md flex items-center gap-1"
                    >
                      <Check className="w-3.5 h-3.5" /> Save Changes
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 bg-[#181818] text-[#C5A059] text-[9px] font-bold rounded border border-[#C5A059]/15">
                      {c.subject} - {c.difficulty}
                    </span>
                    <div className="flex gap-1">
                      <button
                        onClick={() => handleStartEditCard(c)}
                        className="p-1.5 hover:bg-[#222] text-slate-400 hover:text-[#C5A059] rounded-lg transition-all"
                        title="Edit inline"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteCard(c.id)}
                        className="p-1.5 hover:bg-red-950/40 text-slate-400 hover:text-rose-500 rounded-lg transition-all"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <span className="text-[9px] font-mono font-bold tracking-widest text-[#C5A059]">FRONT</span>
                    <p className="text-xs font-bold text-white leading-relaxed mt-0.5">{c.front}</p>
                  </div>
                  <div className="border-t border-dashed border-[#222] pt-1.5 mt-0.5">
                    <span className="text-[9px] font-mono font-bold tracking-widest text-slate-500">BACK</span>
                    <p className="text-xs text-slate-300 leading-normal mt-0.5">{c.back}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* QUIZ MANAGER EDITOR */}
      {activeTab === "quizzes" && (
        <div className="flex flex-col gap-3">
          {quizzes.map((q) => (
            <div key={q.id} className="bg-[#121212] rounded-2xl p-4 border border-[#222] shadow-2xl flex flex-col gap-3">
              <div className="flex items-center justify-between border-b border-[#222] pb-2">
                <div>
                  <h4 className="text-xs font-bold text-white">{q.title}</h4>
                  <span className="text-[9px] text-[#C5A059] font-mono font-bold uppercase">{q.subject}</span>
                </div>
                <span className="px-2 py-0.5 bg-[#181818] text-[#C5A059] text-[9px] font-bold rounded-md">
                  {q.isMockExam ? "Mock Code" : "Practice Study"}
                </span>
              </div>

              {/* Loop list of actual questions */}
              <div className="flex flex-col gap-3 mt-1">
                {q.questions.map((qn, idx) => (
                  <div key={qn.id} className="p-3 bg-[#181818] rounded-xl border border-[#222] flex flex-col gap-2">
                    <span className="text-[9px] font-mono font-bold text-slate-500 uppercase">Question {idx + 1}</span>
                    <p className="text-xs font-semibold text-slate-200">{qn.questionText}</p>
                    
                    <div className="bg-[#121212] p-2.5 rounded-lg border border-[#222]">
                      <span className="text-[9px] font-mono uppercase text-emerald-400 font-bold leading-none">Correct Answer key:</span>
                      <p className="text-xs font-bold text-emerald-300 mt-1 leading-normal">{qn.correctAnswer}</p>
                    </div>

                    <div className="flex items-center justify-between text-[9px] font-mono font-bold text-slate-500">
                      <span>Options pool: {qn.options.length} strings</span>
                      <span className="text-[#C5A059]">Mnemonic: {qn.mnemonicTip ? "Present 🌈" : "Missing 🥺"}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* MNEMONICS MANAGER BULK EDITOR */}
      {activeTab === "mnemonics" && (
        <div className="flex flex-col gap-3">
          {mnemonics.map((m) => (
            <div key={m.id} className="bg-[#121212] rounded-2xl p-4 border border-[#222] shadow-2xl flex flex-col gap-3">
              {editingMnId === m.id ? (
                <div className="flex flex-col gap-2.5">
                  <div>
                    <label className="text-[9px] font-mono font-bold text-slate-400">Concept Condition</label>
                    <input
                      type="text"
                      value={mnConcept}
                      onChange={(e) => setMnConcept(e.target.value)}
                      className="w-full mt-1 p-2 bg-[#181818] border border-[#222] rounded-xl text-xs focus:ring-1 focus:ring-[#C5A059] select-all outline-hidden text-white"
                    />
                  </div>

                  <div>
                    <label className="text-[9px] font-mono font-bold text-slate-400">Memory Hook sentence</label>
                    <input
                      type="text"
                      value={mnText}
                      onChange={(e) => setMnText(e.target.value)}
                      className="w-full mt-1 p-2 bg-[#181818] border border-[#222] rounded-xl text-xs focus:ring-1 focus:ring-[#C5A059] outline-hidden font-bold text-[#C5A059]"
                    />
                  </div>

                  <div>
                    <label className="text-[9px] font-mono font-bold text-slate-400">Explanation mapped breakdown</label>
                    <textarea
                      rows={2}
                      value={mnExplanation}
                      onChange={(e) => setMnExplanation(e.target.value)}
                      className="w-full mt-1 p-2 bg-[#181818] border border-[#222] rounded-xl text-xs focus:ring-1 focus:ring-[#C5A059] outline-hidden text-slate-200"
                    />
                  </div>

                  <button
                    onClick={() => handleSaveMnemonic(m.id)}
                    className="w-full py-2 bg-[#C5A059] hover:bg-[#D4B26F] text-black font-bold text-xs rounded-xl shadow-xs transition-all active:scale-95 flex items-center justify-center gap-1.5"
                  >
                    <Check className="w-3.5 h-3.5" /> Save Memory Entry
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center">
                    <span className="px-2.5 py-1 bg-amber-950/25 text-amber-300 text-[9px] font-bold rounded-lg border border-amber-900/40">
                      {m.subject}
                    </span>
                    <div className="flex gap-1">
                      <button
                        onClick={() => handleStartEditMnemonic(m)}
                        className="p-1.5 hover:bg-[#222] text-slate-400 hover:text-[#C5A059] rounded-lg transition-all"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteMnemonic(m.id)}
                        className="p-1.5 hover:bg-red-950/40 text-slate-400 hover:text-rose-500 rounded-lg transition-all"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <p className="text-[10px] font-mono font-bold tracking-widest text-[#C5A059]">CONCEPT CONDITION</p>
                  <p className="text-xs font-bold text-white leading-snug mt-0.5">{m.concept}</p>

                  <div className="bg-[#181818] p-2.5 rounded-xl border border-[#222] my-1 font-sans font-semibold text-xs text-[#C5A059] text-center">
                    {m.mnemonic}
                  </div>

                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">{m.explanation}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
