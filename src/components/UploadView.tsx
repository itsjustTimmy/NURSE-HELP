import React, { useState } from "react";
import { Upload, FileText, CheckCircle, Brain, Sparkles, Trophy, ListCollapse, PlusCircle, Trash2 } from "lucide-react";

interface UploadViewProps {
  onAddMaterial: (material: {
    title: string;
    subject: string;
    topic: string;
    text: string;
    difficulty: "Easy" | "Medium" | "Hard" | "Council Wahala";
  }) => void;
  onGenerateStudyAids: (
    text: string,
    mode: "flashcards" | "quiz" | "mnemonic",
    subject: string
  ) => Promise<void>;
}

export default function UploadView({ onAddMaterial, onGenerateStudyAids }: UploadViewProps) {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("Anatomy & Physiology");
  const [topic, setTopic] = useState("");
  const [text, setText] = useState("");
  const [difficulty, setDifficulty] = useState<"Easy" | "Medium" | "Hard" | "Council Wahala">("Medium");

  const [loadingMode, setLoadingMode] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState("");
  const [dragActive, setDragActive] = useState(false);
  const [fileName, setFileName] = useState("");

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setFileName(file.name);
      // Auto-populate title using file name
      setTitle(file.name.replace(/\.[^/.]+$/, ""));
      
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setText(event.target.result as string);
        }
      };
      reader.readAsText(file);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setFileName(file.name);
      setTitle(file.name.replace(/\.[^/.]+$/, ""));
      
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setText(event.target.result as string);
        }
      };
      reader.readAsText(file);
    }
  };

  const handleProcess = async (mode: "flashcards" | "quiz" | "mnemonic") => {
    if (!text.trim()) {
      alert("Let's add some text or upload a study guide before compiling, beautiful! 🥺");
      return;
    }

    setLoadingMode(mode);
    const messages = [
      "Securing your gorgeous materials... 📚",
      "Scanning with high-yield nursing telemetry... 🩺",
      "Drafting perfect mnemonic devices... 💡",
      "Almost ready, Ayomi! Brewing with love... 💖☕"
    ];

    let messageIdx = 0;
    setStatusMessage(messages[0]);
    
    const interval = setInterval(() => {
      messageIdx = (messageIdx + 1) % messages.length;
      setStatusMessage(messages[messageIdx]);
    }, 2000);

    try {
      await onGenerateStudyAids(text, mode, subject);
      // Save material also
      onAddMaterial({
        title: title || fileName || "AI Extracted Study Notes",
        subject,
        topic: topic || "General Concepts",
        text,
        difficulty
      });
      
      setTitle("");
      setTopic("");
      setText("");
      setFileName("");
    } catch (error) {
      console.error(error);
    } finally {
      clearInterval(interval);
      setLoadingMode(null);
      setStatusMessage("");
    }
  };

  return (
    <div className="flex flex-col gap-6 animate-fade-in pb-8">
      <div>
        <h2 className="font-sans font-bold text-xl text-white flex items-center gap-1.5">
          Upload Study Materials <span className="animate-pulse">📚✨</span>
        </h2>
        <p className="text-xs text-slate-400 font-medium">Add PDFs, docx notes or paste lecture questions below.</p>
      </div>

      {/* Drag & Drop Card */}
      <div
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        className={`relative cursor-pointer p-6 rounded-3xl border-2 border-dashed flex flex-col items-center justify-center text-center transition-all ${
          dragActive
            ? "border-[#C5A059] bg-[#1a1a1a]"
            : "border-[#222] bg-[#121212] hover:bg-[#151515]"
        }`}
      >
        <Upload className="w-10 h-10 text-[#C5A059] animate-bounce mb-3" />
        <span className="font-semibold text-xs text-slate-200">Drag & Drop TXT, PDF or Word notes</span>
        <span className="text-[10px] text-slate-500 mt-1">Files up to 10MB</span>
        
        <input
          id="file-upload-input"
          type="file"
          accept=".txt,.doc,.docx,.pdf"
          onChange={handleFileInput}
          className="hidden"
        />
        
        <label
          htmlFor="file-upload-input"
          className="mt-4 px-4 py-1.5 bg-[#222] hover:bg-[#333] text-[#C5A059] text-xs font-semibold rounded-full transition-all border border-[#C5A059]/15 cursor-pointer"
        >
          Browse Files
        </label>

        {fileName && (
          <div className="mt-3 flex items-center gap-2 px-3 py-1 bg-emerald-950/20 rounded-full border border-emerald-900/45">
            <FileText className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-[10px] font-mono font-bold text-emerald-300 truncate max-w-[180px]">{fileName}</span>
          </div>
        )}
      </div>

      {/* Manual Input form */}
      <div className="bg-[#121212] rounded-3xl p-5 border border-[#222] shadow-2xl flex flex-col gap-4">
        <h3 className="font-sans font-semibold text-xs uppercase tracking-wider text-slate-300">Manual Note Insertion</h3>

        <div className="flex flex-col gap-3">
          <div>
            <label className="text-[10px] font-mono uppercase font-bold text-slate-500 px-1">Study Material Title</label>
            <input
              type="text"
              placeholder="e.g. Resit Prep GI Surgery"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full mt-1 p-3 bg-[#181818] rounded-2xl border border-[#222] text-xs focus:ring-1 focus:ring-[#C5A059] text-white outline-hidden"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] font-mono uppercase font-bold text-slate-500 px-1">Subject Area</label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full mt-1 p-2.5 bg-[#181818] rounded-2xl border border-[#222] text-[11px] text-white focus:ring-1 focus:ring-[#C5A059] outline-hidden"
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

            <div>
              <label className="text-[10px] font-mono uppercase font-bold text-slate-500 px-1">Specific Topic</label>
              <input
                type="text"
                placeholder="e.g., Sensory System"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full mt-1 p-2.5 bg-[#181818] rounded-2xl border border-[#222] text-[11px] text-white focus:ring-1 focus:ring-[#C5A059] outline-hidden"
              />
            </div>
          </div>

          <div>
            <label className="text-[10px] font-mono uppercase font-bold text-slate-500 px-1">Concept Notes or Material Text</label>
            <textarea
              rows={5}
              placeholder="Paste lecture guides, past questions or summary slides directly here. My AI brain will turn it into flashcards and quizzes instantly, babe! ✨"
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full mt-1 p-3 bg-[#181818] rounded-2xl border border-[#222] text-xs focus:ring-1 focus:ring-[#C5A059] text-white outline-hidden resize-none leading-relaxed"
            />
          </div>

          <div>
            <label className="text-[10px] font-mono uppercase font-bold text-slate-500 px-1">Review Difficulty Target</label>
            <div className="flex gap-2 mt-1">
              {(["Easy", "Medium", "Hard", "Council Wahala"] as const).map((level) => (
                <button
                  type="button"
                  key={level}
                  onClick={() => setDifficulty(level)}
                  className={`flex-1 py-1 px-1.5 rounded-xl text-[10px] font-bold border transition-all ${
                    difficulty === level
                      ? "bg-[#C5A059] border-[#C5A059] text-black scale-102"
                      : "bg-[#181818] border-[#222] text-slate-400 hover:bg-[#222]"
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Generator triggers */}
      <div className="flex flex-col gap-2">
        <span className="text-[9px] font-mono font-bold text-slate-500 text-center uppercase tracking-widest leading-none">LAUNCH AI COMPILER</span>
        
        {loadingMode ? (
          <div className="w-full flex flex-col items-center justify-center p-6 bg-[#141414] rounded-3xl border border-[#222] animate-pulse">
            <Sparkles className="w-8 h-8 text-[#C5A059] animate-spin mb-2" />
            <p className="text-xs font-semibold text-[#C5A059]">{statusMessage}</p>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => handleProcess("flashcards")}
              className="p-4 bg-[#121212] hover:bg-[#1a1a1a] border border-[#222] rounded-2xl shadow-xs flex flex-col items-center text-center gap-1.5 active:scale-95 transition-all text-white hover:border-[#C5A059]/20"
            >
              <Brain className="w-5 h-5 text-[#C5A059]" />
              <span className="text-[10px] font-semibold text-slate-300">Generate Cards</span>
            </button>

            <button
              onClick={() => handleProcess("quiz")}
              className="p-4 bg-[#121212] hover:bg-[#1a1a1a] border border-[#222] rounded-2xl shadow-xs flex flex-col items-center text-center gap-1.5 active:scale-95 transition-all text-white hover:border-[#C5A059]/20"
            >
              <Trophy className="w-5 h-5 text-[#C5A059]" />
              <span className="text-[10px] font-semibold text-slate-300">Generate Quizzes</span>
            </button>

            <button
              onClick={() => handleProcess("mnemonic")}
              className="p-4 bg-[#121212] hover:bg-[#1a1a1a] border border-[#222] rounded-2xl shadow-xs flex flex-col items-center text-center gap-1.5 active:scale-95 transition-all text-white hover:border-[#C5A059]/20"
            >
              <Sparkles className="w-5 h-5 text-[#C5A059]" />
              <span className="text-[10px] font-semibold text-slate-300">Make Mnemonics</span>
            </button>
          </div>
        )}
      </div>

      {/* Loving footer reminder */}
      <p className="text-[10px] text-center text-slate-400 leading-normal italic px-4 select-none">
        "Every page you upload gets organized carefully into our study tracker. I will make sure we tackle every council syllabus point together, my love! ❤️"
      </p>
    </div>
  );
}
