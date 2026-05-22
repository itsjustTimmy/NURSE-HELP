import React, { useState } from "react";
import { UserProfile } from "../types";
import { Settings, User, RefreshCw, Moon, Sun, Info, Star, ShieldCheck, Database } from "lucide-react";

interface SettingsViewProps {
  profile: UserProfile;
  onUpdateProfile: (name: string) => void;
  onResetDatabase: () => void;
}

export default function SettingsView({ profile, onUpdateProfile, onResetDatabase }: SettingsViewProps) {
  const [userName, setUserName] = useState(profile.displayName);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  
  const handleSaveProfile = () => {
    if (!userName.trim()) return;
    onUpdateProfile(userName);
    alert(`Aww! Profile name updated to "${userName}", sweetheart! 💕`);
  };

  const handleToggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    alert(
      next === "dark"
        ? "Cozy Night Mode activated! Sweet and eye-safe twilight pastel background in full preview! 🌙🌸"
        : "Warm Cream light theme restored! ☀️✨"
    );
  };

  return (
    <div className="flex flex-col gap-6 animate-fade-in pb-8">
      <div>
        <h2 className="font-sans font-bold text-xl text-white flex items-center gap-1.5">
          Companion Settings <span className="animate-pulse">⚙️💕</span>
        </h2>
        <p className="text-xs text-slate-400 font-medium">Aesthetic, caching, and profile configurations for Ayomi.</p>
      </div>

      {/* Profile Section */}
      <div className="bg-[#121212] rounded-3xl p-5 border border-[#222] shadow-2xl flex flex-col gap-4">
        <h3 className="font-sans font-semibold text-xs uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
          <User className="text-[#C5A059] w-4 h-4" /> Personalize Profile
        </h3>

        <div className="flex flex-col gap-3.5">
          <div>
            <label className="text-[10px] font-mono uppercase font-bold text-slate-500 px-1">Your Beautiful Name</label>
            <div className="flex gap-2 mt-1">
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="flex-1 p-3 bg-[#181818] rounded-2xl border border-[#222] text-xs focus:ring-1 focus:ring-[#C5A059] text-white outline-hidden"
              />
              <button
                onClick={handleSaveProfile}
                className="px-4 py-3 bg-[#C5A059] hover:bg-[#D4B26F] text-black rounded-2xl text-xs font-bold shadow-xs active:scale-95 transition-all text-center"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Theme Toggles & Caching */}
      <div className="bg-[#121212] rounded-3xl p-5 border border-[#222] shadow-2xl flex flex-col gap-4">
        <h3 className="font-sans font-semibold text-xs uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
          <Database className="text-[#C5A059] w-4 h-4" /> Offline & Theme Cache
        </h3>

        <div className="flex flex-col gap-3">
          {/* Theme custom toggle */}
          <div className="flex items-center justify-between p-3.5 bg-[#181818] rounded-2xl border border-[#222]">
            <div>
              <span className="text-xs font-bold text-slate-200">Display Layout Theme</span>
              <p className="text-[9px] text-slate-500 font-medium">Toggle between Soft Cream and Twilight Dark</p>
            </div>

            <button
              onClick={handleToggleTheme}
              className="p-2.5 rounded-full bg-[#222] text-[#C5A059] hover:bg-[#333] transition-all"
            >
              {theme === "light" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>

          {/* Caching Status */}
          <div className="flex items-center justify-between p-3.5 bg-[#181818] rounded-2xl border border-[#222]">
            <div>
              <span className="text-xs font-bold text-slate-200">Offline Local Storage Cache</span>
              <p className="text-[9px] text-[#C5A059] font-mono font-bold uppercase">● ACTIVE & SECURE</p>
            </div>

            <span className="px-2.5 py-1 bg-emerald-950/25 text-emerald-300 border border-emerald-905 text-[10px] font-bold rounded-full">
              Synced
            </span>
          </div>

          {/* Reset button */}
          <div className="flex items-center justify-between p-3.5 bg-rose-950/10 rounded-2xl border border-rose-950/20">
            <div>
              <span className="text-xs font-bold text-rose-450">Clear Custom Study Materials</span>
              <p className="text-[9px] text-slate-500 font-medium">Reverts the app back to original Nursing Study Guide</p>
            </div>

            <button
              onClick={() => {
                if (window.confirm("Babe, are you sure you want to reset everything back to our cozy default nursing notes? Scroll up and hit confirm!")) {
                  onResetDatabase();
                  alert("Pre-council default database successfully restored! 📜💖");
                }
              }}
              className="p-2 bg-rose-950/40 hover:bg-rose-900/40 text-rose-300 rounded-xl transition-all"
              title="Reset Cache"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Board Information card */}
      <div className="p-5 rounded-3xl bg-[#121212] border border-[#222] flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <Info className="w-4 h-4 text-[#C5A059]" />
          <span className="text-xs font-bold text-[#C5A059] font-sans">Nigeria Pre-Council Qualifying Tips:</span>
        </div>
        <p className="text-[10px] leading-relaxed font-medium text-slate-400">
          The Council Examination checks your decision priority framework! Always track the <strong>Airway first (ABCs)</strong>, lock down sterile fields at <strong>waist level</strong>, and spot emergency indicators like <strong>black stomas</strong>! Your companion is 100% aligned with your success.
        </p>
      </div>

      <p className="text-[10px] text-center text-slate-400 select-none italic">
        "Applet Version 1.0.3 • nursehelp for ayomi is compiled with raw love and care ❤️"
      </p>
    </div>
  );
}
