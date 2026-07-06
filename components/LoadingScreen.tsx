"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsFadingOut(true);
    }, 1200); // Tampil 1.2 detik lalu mulai fade out

    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-primary-bg"
      initial={{ opacity: 1 }}
      animate={isFadingOut ? { opacity: 0 } : { opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      onAnimationComplete={() => {
        if (isFadingOut) {
          onComplete();
        }
      }}
    >
      <div className="text-center px-6">
        <motion.h1
          className="font-heading text-xl md:text-2xl text-text-accent tracking-wider font-light"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          Preparing your surprise...
        </motion.h1>
        <motion.div
          className="mt-4 h-[1px] bg-accent/40 w-16 mx-auto"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.2, duration: 0.8, ease: "easeInOut" }}
        />
      </div>
    </motion.div>
  );
}
