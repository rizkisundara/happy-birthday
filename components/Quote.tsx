"use client";

import { motion } from "framer-motion";
import { useScroll } from "@/hooks/useScroll";

export default function Quote() {
  const { ref, isInView } = useScroll<HTMLDivElement>({ threshold: 0.15 });

  return (
    <section className="relative w-full py-20 bg-primary-bg flex flex-col items-center justify-center px-6 overflow-hidden">
      <motion.div
        ref={ref}
        className="max-w-[430px] w-full bg-white rounded-[30px] px-8 py-14 text-center shadow-soft border border-text-accent/5 flex flex-col items-center justify-center"
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <span className="text-4xl text-accent font-quote leading-none select-none mb-4">
          &ldquo;
        </span>
        <p className="font-quote text-xl md:text-2xl text-text-accent italic leading-relaxed tracking-wide mb-4">
          Never stop smiling because your smile makes the world a little brighter.
        </p>
        <span className="text-4xl text-accent font-quote leading-none select-none">
          &rdquo;
        </span>
      </motion.div>
    </section>
  );
}
