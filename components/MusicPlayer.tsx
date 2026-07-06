"use client";

import { useEffect } from "react";
import { useAudio } from "@/hooks/useAudio";
import { motion } from "framer-motion";
import { Play, Pause } from "lucide-react";

export default function MusicPlayer() {
  const { isPlaying, toggle, play } = useAudio();

  // Memutar musik otomatis ketika komponen di-mount
  // (karena komponen ini dipasang di page.tsx hanya setelah tombol Open diklik)
  useEffect(() => {
    play();
  }, [play]);

  return (
    <motion.button
      onClick={toggle}
      className="fixed bottom-[calc(1.5rem+env(safe-area-inset-bottom,0px))] right-[calc(1.5rem+env(safe-area-inset-right,0px))] z-40 w-12 h-12 flex items-center justify-center rounded-full bg-accent text-text-accent shadow-premium border border-text-accent/10 focus:outline-none cursor-pointer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0, opacity: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      aria-label={isPlaying ? "Pause music" : "Play music"}
    >
      {isPlaying ? (
        <Pause className="w-5 h-5" />
      ) : (
        <Play className="w-5 h-5 translate-x-[1px]" />
      )}
    </motion.button>
  );
}
