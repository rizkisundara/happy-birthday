"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ConfettiPiece {
  id: number;
  color: string;
  shape: "circle" | "square";
  x: number; // percentage
  size: number;
  duration: number;
  delay: number;
  rotation: number;
  sway: number;
}

interface ConfettiProps {
  trigger: boolean;
}

const CELEBRATORY_COLORS = [
  "#D8BFAA", // Accent
  "#8C6E5A", // Text Accent
  "#FFD700", // Gold
  "#FF6B6B", // Coral Red
  "#4D96FF", // Sky Blue
  "#6BCB77", // Mint Green
  "#E0B0FF", // Mauve
];

export default function Confetti({ trigger }: ConfettiProps) {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    if (!trigger) {
      setPieces([]);
      return;
    }

    // Generate confetti pieces
    const generated: ConfettiPiece[] = Array.from({ length: 80 }).map((_, i) => ({
      id: i,
      color: CELEBRATORY_COLORS[Math.floor(Math.random() * CELEBRATORY_COLORS.length)],
      shape: Math.random() > 0.5 ? "circle" : "square",
      x: Math.random() * 100,
      size: Math.random() * 8 + 6, // 6px sampai 14px
      duration: Math.random() * 2.5 + 1.5, // 1.5s sampai 4.0s
      delay: Math.random() * 1.5,
      rotation: Math.random() * 720 - 360,
      sway: Math.random() * 40 - 20, // sway horizontal
    }));

    setPieces(generated);

    // Hentikan otomatis setelah 4.5 detik
    const timer = setTimeout(() => {
      setPieces([]);
    }, 4500);

    return () => clearTimeout(timer);
  }, [trigger]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      <AnimatePresence>
        {pieces.map((p) => (
          <motion.div
            key={p.id}
            className="absolute"
            style={{
              left: `${p.x}%`,
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              borderRadius: p.shape === "circle" ? "50%" : "2px",
              top: -20,
            }}
            initial={{ y: -20, opacity: 1, rotate: 0 }}
            animate={{
              y: "105vh",
              x: [0, p.sway, -p.sway, p.sway / 2],
              rotate: p.rotation,
              opacity: [1, 1, 0.8, 0],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              ease: "linear",
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
