import React from "react";
import { Home, BookOpen, Trophy, Upload, Heart, Sparkles, Settings } from "lucide-react";

interface BottomNavProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
  xp: number;
  streak: number;
}

export default function BottomNav({ currentTab, onTabChange, xp, streak }: BottomNavProps) {
  const tabs = [
    { id: "dashboard", label: "Home", icon: Home },
    { id: "flashcards", label: "Cards", icon: BookOpen },
    { id: "quiz", label: "Quiz", icon: Trophy },
    { id: "upload", label: "Upload", icon: Upload },
    { id: "mnemonics", label: "Memory", icon: Sparkles },
    { id: "assistant", label: "Chat", icon: Heart },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-center px-4 pb-4">
      <div className="w-full max-w-md bg-[#121212]/95 backdrop-blur-md rounded-2xl shadow-2xl border border-[#222] px-2 py-2 flex items-center justify-around">
        {tabs.map((tab) => {
          const IconComponent = tab.icon;
          const isActive = currentTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className="relative flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all duration-300 group"
              style={{ minWidth: "48px", minHeight: "44px" }}
            >
              {tab.id === "assistant" && (
                <span className="absolute top-1 right-2 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C5A059] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C5A059]"></span>
                </span>
              )}

              <IconComponent
                className={`w-5 h-5 transition-all ${
                  isActive
                    ? "text-[#C5A059] scale-110 stroke-[2.5]"
                    : "text-slate-400 group-hover:text-[#C5A059]/80 group-hover:scale-105"
                }`}
              />
              <span
                className={`text-[9px] mt-1 font-medium select-none ${
                  isActive
                    ? "text-[#C5A059] font-semibold"
                    : "text-slate-500 group-hover:text-slate-300"
                }`}
              >
                {tab.label}
              </span>

              {isActive && (
                <div className="absolute -bottom-1 w-5 h-1 bg-[#C5A059] rounded-full" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
