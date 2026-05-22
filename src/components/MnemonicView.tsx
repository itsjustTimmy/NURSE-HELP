import React, { useState } from "react";
import { MnemonicEntry } from "../types";
import { Sparkles, PlusCircle, Bookmark, Trash2, Heart, Search, HelpCircle, Lightbulb } from "lucide-react";

interface MnemonicViewProps {
  mnemonics: MnemonicEntry[];
  onAddMnemonic: (m: { concept: string; mnemonic: string; explanation: string; subject: string }) => void;
  onDeleteMnemonic: (id: string) => void;
}

export default function MnemonicView({ mnemonics, onAddMnemonic, onDeleteMnemonic }: MnemonicViewProps) {
  const [concept, setConcept] = useState("");
  const [mnemonic, setMnemonic] = useState("");
  const [explanation, setExplanation] = useState("");
  const [subject, setSubject] = useState("Anatomy & Physiology");
  
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!concept || !mnemonic || !explanation) {
      alert("Please fill out all memory details, beautiful! 🥺");
      return;
    }
    onAddMnemonic({ concept, mnemonic, explanation, subject });
    setConcept("");
    setMnemonic("");
    setExplanation("");
    setShowAddForm(false);
  };

  const filteredMnemonics = mnemonics.filter((m) =>
    m.concept.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.mnemonic.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6 animate-fade-in pb-8">
      <div>
        <h2 className="font-display font-bold text-xl text-slate-800 flex items-center gap-1.5">
          Cheeky Medical Mnemonics <span className="animate-pulse">💡💖</span>
        </h2>
        <p className="text-xs text-slate-500 font-medium font-sans">Fun medical acronyms and emotional memory anchors to destroy pre-council papers.</p>
      </div>

      <div className="flex gap-2.5">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search memory aids..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-[#121212] rounded-2xl border border-[#222] text-xs focus:ring-1 focus:ring-[#C5A059] text-white outline-hidden shadow-xs"
          />
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-4 py-2.5 bg-gradient-to-r from-[#C5A059] to-[#D4B26F] text-black font-semibold rounded-2xl text-xs flex items-center gap-2 shadow-sm transition-all active:scale-95 shrink-0"
        >
          <PlusCircle className="w-4 h-4" /> {showAddForm ? "Close" : "Create"}
        </button>
      </div>

      {/* Manual Creation form */}
      {showAddForm && (
        <form onSubmit={handleSubmit} className="bg-[#121212] rounded-3xl p-5 border border-[#222] shadow-2xl flex flex-col gap-4 animate-scale-up">
          <h3 className="font-sans font-semibold text-xs uppercase tracking-wider text-slate-300 flex items-center gap-1">
            <Lightbulb className="w-4 h-4 text-[#C5A059]" /> New Memory Hook
          </h3>

          <div className="flex flex-col gap-3">
            <div>
              <label className="text-[10px] font-mono uppercase font-bold text-slate-400 px-1">Medical Concept or Condition</label>
              <input
                type="text"
                placeholder="e.g. Pre-Eclampsia Triad symptoms"
                value={concept}
                onChange={(e) => setConcept(e.target.value)}
                className="w-full mt-1 p-3 bg-[#181818] rounded-2xl border border-[#222] text-xs focus:ring-1 focus:ring-[#C5A059] text-white outline-hidden"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] font-mono uppercase font-bold text-slate-400 px-1">Acronym / Memory Sentence</label>
                <input
                  type="text"
                  placeholder="e.g. H.E.A.D."
                  value={mnemonic}
                  onChange={(e) => setMnemonic(e.target.value)}
                  className="w-full mt-1 p-2.5 bg-[#181818] rounded-2xl border border-[#222] text-xs font-bold focus:ring-1 focus:ring-[#C5A059] outline-hidden text-[#C5A059]"
                />
              </div>

              <div>
                <label className="text-[10px] font-mono uppercase font-bold text-slate-400 px-1">Subject Area</label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full mt-1 p-2 bg-[#181818] rounded-2xl border border-[#222] text-[11px] focus:ring-1 focus:ring-[#C5A059] text-white outline-hidden"
                >
                  <option>Anatomy & Physiology</option>
                  <option>Medical-Surgical</option>
                  <option>Pharmacology</option>
                  <option>Psychiatric Nursing</option>
                  <option>Maternal-Child Health</option>
                  <option>Emergency Nursing</option>
                  <option>Fundamentals of Nursing</option>
                  <option>Community Health</option>
                  <option>Nursing Research</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-[10px] font-mono uppercase font-bold text-slate-400 px-1">Scientific breakdown Mapping</label>
              <textarea
                rows={3}
                placeholder="e.g. H = Hypertension, E = Edema, etc. Explain why this is correct in a supportive tone!"
                value={explanation}
                onChange={(e) => setExplanation(e.target.value)}
                className="w-full mt-1 p-3 bg-[#181818] rounded-2xl border border-[#222] text-xs focus:ring-1 focus:ring-[#C5A059] text-white outline-hidden resize-none leading-relaxed"
              />
            </div>

            <button
              type="submit"
              className="w-full mt-2 py-3 bg-gradient-to-r from-[#C5A059] to-[#D4B26F] text-black font-bold rounded-2xl text-xs shadow-md transition-all active:scale-95 flex items-center justify-center gap-1.5"
            >
              Add Hook to Memory Safe 💖
            </button>
          </div>
        </form>
      )}

      {/* Mnemonics Cards list */}
      <div className="flex flex-col gap-4">
        {filteredMnemonics.length === 0 ? (
          <p className="text-xs text-slate-400 text-center py-6">No matching memory tools located, beauty! 🥺</p>
        ) : (
          filteredMnemonics.map((entry) => (
            <div
              key={entry.id}
              className="bg-[#121212] rounded-3xl p-5 border border-[#222] shadow-md flex flex-col gap-3.5 relative overflow-hidden transition-all hover:border-[#C5A059]/20"
            >
              {/* Highlight ribbon */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C5A059] to-[#D4B26F]" />

              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 bg-[#1c1c1c] text-[#C5A059] font-sans text-[9px] font-bold rounded-md border border-[#C5A059]/10">
                  {entry.subject}
                </span>

                <div className="flex items-center gap-1">
                  <span className="text-[9px] font-mono text-slate-400 font-bold uppercase">Memory Anchor</span>
                  {entry.id.startsWith("custom_") && (
                    <button
                      onClick={() => onDeleteMnemonic(entry.id)}
                      className="p-1 px-[5px] hover:bg-red-950/40 text-red-500 rounded-md transition-all"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div>
                <p className="text-xs font-mono font-bold uppercase tracking-wide text-slate-500 leading-none mb-1">Concept</p>
                <h3 className="font-sans font-bold text-sm text-white">{entry.concept}</h3>
              </div>

              <div className="bg-[#181818] p-3.5 rounded-2xl border border-[#222] text-center relative">
                <span className="absolute top-1 left-2 text-xs">💭</span>
                <p className="font-sans font-semibold text-xs text-[#C5A059]">{entry.mnemonic}</p>
              </div>

              <div>
                <p className="text-[10px] font-semibold text-slate-500 uppercase font-mono leading-none mb-1">Clinical breakdown</p>
                <p className="text-xs leading-relaxed text-slate-300 font-medium">{entry.explanation}</p>
              </div>
            </div>
          ))
        )}
      </div>

      <p className="text-[10px] text-center text-slate-400 select-none italic mt-2">
        "Cheeky memory tricks make medical terms stick like glue. Read them before sleeping, sweetheart! 🧠💤"
      </p>
    </div>
  );
}
