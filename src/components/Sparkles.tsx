import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface SparkleParticle {
  id: string;
  x: number;
  y: number;
  size: number;
  color: string;
  emoji: string;
}

export default function Sparkles({ trigger }: { trigger: number }) {
  const [particles, setParticles] = useState<SparkleParticle[]>([]);

  useEffect(() => {
    if (trigger === 0) return;

    const emojis = ["💖", "✨", "🌸", "⭐️", "🩺", "🧁"];
    const colors = ["text-pink-primary", "text-amber-400", "text-[#df476f]", "text-[#7068ff]"];
    
    const newParticles: SparkleParticle[] = Array.from({ length: 12 }).map((_, i) => ({
      id: `${trigger}-${i}`,
      x: Math.random() * 200 - 100, // random offset from center
      y: Math.random() * -150 - 50, // random height upward fly
      size: Math.random() * 20 + 12,
      color: colors[Math.floor(Math.random() * colors.length)],
      emoji: emojis[Math.floor(Math.random() * emojis.length)],
    }));

    setParticles((prev) => [...prev, ...newParticles]);

    // Clear after animation finishes
    const timer = setTimeout(() => {
      setParticles((prev) => prev.filter((p) => !p.id.startsWith(`${trigger}-`)));
    }, 2000);

    return () => clearTimeout(timer);
  }, [trigger]);

  return (
    <div className="absolute inset-0 pointer-events-none z-50 flex items-center justify-center overflow-hidden sparkle-container">
      <AnimatePresence>
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
            animate={{
              opacity: [0, 1, 1, 0],
              scale: [0.3, 1.2, 1, 0.5],
              x: p.x,
              y: p.y,
              rotate: Math.random() * 360,
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 1.5,
              ease: "easeOut",
            }}
            className="absolute text-center drop-shadow-md"
            style={{ fontSize: `${p.size}px` }}
          >
            {p.emoji}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
