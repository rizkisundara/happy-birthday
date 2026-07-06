"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useScroll } from "@/hooks/useScroll";
import { Sparkles, AlertCircle } from "lucide-react";

interface StarParticle {
  id: number;
  x: number;
  size: number;
  delay: number;
  duration: number;
}

export default function Wish() {
  const [wish, setWish] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [stars, setStars] = useState<StarParticle[]>([]);
  const { ref, isInView } = useScroll<HTMLDivElement>({ threshold: 0.15 });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!wish.trim() || status === "sending") return;

    setStatus("sending");

    // Generate bintang-bintang bergerak ke atas
    const generated: StarParticle[] = Array.from({ length: 16 }).map((_, i) => ({
      id: i,
      x: Math.random() * 80 + 10, // pos persen horizontal
      size: Math.random() * 0.5 + 0.5, // scale
      delay: Math.random() * 0.3, // delay acak
      duration: Math.random() * 1.2 + 0.8, // durasi melayang
    }));
    setStars(generated);

    try {
      const response = await fetch("/api/send-wish", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ wish }),
      });

      if (response.ok) {
        setStatus("success");
        setWish("");
      } else {
        setStatus("error");
      }
    } catch (err) {
      console.error("Gagal mengirim wish:", err);
      setStatus("error");
    }
  };

  const handleRetry = () => {
    setStatus("idle");
    setStars([]);
  };

  return (
    <section className="relative w-full py-20 bg-secondary-bg flex flex-col items-center justify-center px-6 overflow-hidden">
      <motion.div
        ref={ref}
        className="relative max-w-[430px] w-full bg-white rounded-[30px] px-6 py-10 md:px-8 md:py-12 text-center shadow-soft border border-text-accent/5 flex flex-col items-center justify-center min-h-[340px]"
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <AnimatePresence mode="wait">
          {/* STATE: SUCCESS */}
          {status === "success" && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col items-center gap-4 text-text-accent"
            >
              <motion.div
                animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.1, 1.1, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <Sparkles className="w-8 h-8 text-accent" />
              </motion.div>
              
              <h3 className="font-heading text-xl md:text-2xl font-normal leading-snug mt-2">
                A prayer has been offered for you.
              </h3>
              
              <p className="font-body text-xs text-text-accent/70 leading-relaxed max-w-[280px]">
                May all your wishes come true.
              </p>
              
              <p className="font-quote text-lg md:text-xl font-medium mt-4 italic">
                Happy Birthday 🤍
              </p>
            </motion.div>
          )}

          {/* STATE: ERROR */}
          {status === "error" && (
            <motion.div
              key="error"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col items-center gap-4 text-text-accent"
            >
              <AlertCircle className="w-10 h-10 text-red-500" />
              
              <h3 className="font-heading text-xl md:text-2xl font-normal leading-snug">
                Sorry...
              </h3>
              
              <p className="font-body text-xs text-text-accent/70 leading-relaxed">
                Your wish couldn&apos;t be sent.
              </p>
              
              <p className="font-body text-xs text-text-accent/60 font-medium">
                Please try again.
              </p>

              <button
                onClick={handleRetry}
                className="px-6 py-2 bg-text-accent text-white font-body text-xs rounded-full tracking-wider uppercase hover:bg-text-accent/90 transition-colors shadow-soft duration-300 cursor-pointer mt-4"
              >
                Try Again
              </button>
            </motion.div>
          )}

          {/* STATE: IDLE or SENDING */}
          {(status === "idle" || status === "sending") && (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full flex flex-col items-center"
            >
              {/* Title */}
              <h3 className="font-heading text-2xl md:text-3xl font-normal text-text-accent mb-2 tracking-wide">
                Make a Wish
              </h3>

              {/* Subtitle */}
              <div className="font-body text-xs text-text-accent/60 leading-relaxed max-w-[280px] mb-6">
                <p>Every birthday begins with a wish.</p>
                <p>Take a moment and make one.</p>
              </div>

              {/* Wish Form */}
              <form onSubmit={handleSubmit} className="w-full flex flex-col items-center relative">
                {/* Floating Star Animation */}
                <AnimatePresence>
                  {status === "sending" &&
                    stars.map((star) => (
                      <motion.span
                        key={star.id}
                        className="absolute text-accent pointer-events-none select-none z-20 text-lg"
                        style={{ left: `${star.x}%`, bottom: "60px" }}
                        initial={{ opacity: 0, y: 0, scale: 0 }}
                        animate={{
                          opacity: [0, 1, 1, 0],
                          y: -220,
                          scale: [0, star.size, star.size, 0],
                        }}
                        transition={{
                          duration: star.duration,
                          delay: star.delay,
                          ease: "easeOut",
                        }}
                      >
                        ✦
                      </motion.span>
                    ))}
                </AnimatePresence>

                <textarea
                  value={wish}
                  onChange={(e) => setWish(e.target.value)}
                  placeholder="Write your wish here..."
                  className="w-full min-h-[120px] p-4 rounded-2xl border border-text-accent/20 bg-white focus:border-accent focus:bg-accent/5 focus:shadow-sm outline-none text-sm text-text-accent placeholder-text-accent/40 font-body transition-all duration-300 resize-none z-10"
                  maxLength={500}
                  disabled={status === "sending"}
                />

                <motion.button
                  type="submit"
                  disabled={status === "sending" || !wish.trim()}
                  className="w-full py-3 mt-4 bg-accent text-text-accent font-body text-sm font-semibold rounded-full tracking-[0.12em] uppercase hover:bg-accent/80 transition-colors shadow-soft hover:shadow-premium duration-300 cursor-pointer border border-text-accent/10 disabled:opacity-50 disabled:cursor-not-allowed z-10"
                  whileTap={{ scale: 0.97 }}
                >
                  {status === "sending" ? "Sending your wish..." : "Send Wish"}
                </motion.button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
