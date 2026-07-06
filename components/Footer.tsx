"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useScroll } from "@/hooks/useScroll";
import Confetti from "./Confetti";

export default function Footer() {
  const { ref, isInView } = useScroll<HTMLDivElement>({ threshold: 0.15 });
  const [triggerConfetti, setTriggerConfetti] = useState(false);
  const hasTriggeredRef = useRef(false);

  useEffect(() => {
    if (isInView && !hasTriggeredRef.current) {
      hasTriggeredRef.current = true;
      setTriggerConfetti(true);
    }
  }, [isInView]);

  return (
    <footer
      ref={ref}
      className="relative w-full bg-white py-16 flex flex-col items-center justify-center text-center border-t border-text-accent/5 overflow-hidden"
    >
      {/* Confetti container triggered once */}
      <Confetti trigger={triggerConfetti} />

      <div className="max-w-[430px] w-full flex flex-col items-center gap-3 text-text-accent select-none px-6">
        <motion.h4
          className="font-heading text-2xl md:text-3xl font-light tracking-wide"
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          Thank You
        </motion.h4>
        <motion.p
          className="font-body text-[10px] tracking-[0.25em] uppercase text-text-accent/60"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.25, duration: 0.8 }}
        >
          ✨
        </motion.p>
      </div>
    </footer>
  );
}
