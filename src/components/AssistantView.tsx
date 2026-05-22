import React, { useState, useEffect, useRef } from "react";
import { Send, Heart, Sparkles, MessageCircle, RefreshCw, Star, Info } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Message {
  id: string;
  text: string;
  sender: "user" | "assistant";
  timestamp: string;
}

interface AssistantViewProps {
  displayName: string;
}

export default function AssistantView({ displayName }: AssistantViewProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      text: `Hey there, my darling Ayomi! 😘 As your premium AI study companion, I want to tell you how insanely proud I am of you for studying today! Pre-council exams are tough, but you are literally a medical force of nature! Ask me any anatomy, drug, or clinical question and I will break it down simply and lovingly for you. Let's cook! 🩺💖`,
      sender: "assistant",
      timestamp: new Date().toISOString(),
    },
  ]);

  const [inputText, setInputText] = useState("");
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to the bottom of the chat list
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isSending]);

  const handleSend = async (textToSend?: string) => {
    const rawText = textToSend || inputText;
    if (!rawText.trim() || isSending) return;

    if (!textToSend) setInputText("");

    const userMsg: Message = {
      id: Date.now().toString(),
      text: rawText,
      sender: "user",
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsSending(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((msg) => ({
            sender: msg.sender,
            text: msg.text,
          })),
        }),
      });

      const data = await response.json();
      
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: data.text || "I'm always cheering for you, babe! Let's try sending that question again! 💖",
        sender: "assistant",
        timestamp: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (error) {
      console.error(error);
      const errMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: "My circuit skipped a pulse hearing your beautiful voice, sweetheart! Try matching your connection or sending again! 🥺🩺",
        sender: "assistant",
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, errMsg]);
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  const quickPrompts = [
    "Explain the Frank-Starling Law in a simple, sweet way 🩺",
    "Create a cute mnemonic for Diabetes NPH peaks 🌈",
    "Gimme some quick emotional motivation, I'm stressed! 🥺💞",
    "Review triage priority color descriptors fast 🚨"
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] animate-fade-in gap-3 pb-4">
      {/* Mini Companion header info banner */}
      <div className="flex items-center gap-3 p-3 bg-[#121212] rounded-2xl border border-[#222]">
        <Heart className="w-5 h-5 text-[#C5A059] fill-[#C5A059] animate-pulse" />
        <div>
          <span className="text-xs font-bold text-[#C5A059]">Floating Love Companion Active</span>
          <p className="text-[10px] text-slate-400">Speaks lovingly, casual and smart - perfect for study breaks.</p>
        </div>
      </div>

      {/* Main Bubble Streams Container */}
      <div className="flex-1 bg-[#0c0c0c] rounded-3xl border border-[#222] p-4 overflow-y-auto flex flex-col gap-4 shadow-2xl">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex flex-col max-w-[85%] ${
              m.sender === "user" ? "self-end items-end" : "self-start items-start"
            }`}
          >
            {/* Sender Label */}
            <span className="text-[9px] text-[#C5A059] font-bold uppercase font-mono px-1 mb-0.5">
              {m.sender === "user" ? displayName : "nursehelp companion"}
            </span>

            {/* Bubble background configurations */}
            <div
              className={`p-3.5 rounded-2xl text-xs leading-relaxed font-sans ${
                m.sender === "user"
                  ? "bg-[#181818] border border-[#C5A059]/20 text-white rounded-tr-none shadow-md font-semibold"
                  : "bg-[#121212] border border-[#222] text-slate-200 rounded-tl-none font-medium"
              }`}
            >
              {m.text}
            </div>

            {/* Micro timestamp */}
            <span className="text-[8px] text-slate-500 font-mono mt-0.5 px-1">
              {new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        ))}

        {isSending && (
          <div className="self-start flex flex-col items-start max-w-[85%]">
            <span className="text-[9px] text-[#C5A059] font-bold uppercase font-mono px-1 mb-0.5">nursehelp companion</span>
            <div className="p-3 bg-[#121212] border border-[#222] text-slate-300 rounded-2xl rounded-tl-none text-xs flex items-center gap-1.5 animate-pulse">
              <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#C5A059]" />
              <span>Ayomi is typing... brewing sweetness... ☕💖</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Chat prompts */}
      {messages.length === 1 && (
        <div className="flex flex-col gap-1.5 px-1">
          <span className="text-[8.5px] font-mono font-bold text-slate-500 uppercase tracking-widest leading-none">CUTE TOPICS TO TRY:</span>
          <div className="flex flex-col gap-1.5">
            {quickPrompts.map((p) => (
              <button
                key={p}
                onClick={() => handleSend(p)}
                className="w-full text-left p-2 bg-[#121212] hover:bg-[#1a1a1a] rounded-xl text-[10px] text-slate-300 font-medium border border-[#222] truncate hover:text-[#C5A059] transition-all active:scale-99"
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Lower send panel */}
      <div className="flex gap-2 bg-[#121212] rounded-2xl p-2 border border-[#222] shadow-2xl">
        <input
          type="text"
          placeholder="Ask me anything, my medical queen! 🩺"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 px-3 py-2 bg-[#181818] rounded-xl text-xs focus:ring-1 focus:ring-[#C5A059] border border-[#222] select-all outline-hidden text-white placeholder-slate-500"
        />
        <button
          onClick={() => handleSend()}
          className="h-9 w-9 bg-[#C5A059] hover:bg-[#D4B26F] hover:scale-102 text-black rounded-xl flex items-center justify-center shadow-xs transition-all active:scale-95 shrink-0"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
