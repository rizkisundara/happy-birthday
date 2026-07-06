"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FloatingParticles from "./FloatingParticles";
import ScrollIndicator from "./ScrollIndicator";

interface HeroProps {
  onOpen: () => void;
}

const CORRECT_PIN = "070798";

export default function Hero({ onOpen }: HeroProps) {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [pin, setPin] = useState<string[]>(Array(6).fill(""));
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Focus otomatis ke kotak pertama saat komponen di-mount
  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  const checkPin = (currentPin: string[]) => {
    const code = currentPin.join("");
    if (code.length < 6) return;

    if (code === CORRECT_PIN) {
      setStatus("success");
      setIsTransitioning(true);
      // Panggil callback onOpen saat layar berwarna putih penuh (~600ms)
      setTimeout(() => {
        onOpen();
      }, 600);
    } else {
      setStatus("error");
      // Guncang input, beri feedback salah, lalu reset
      setTimeout(() => {
        setPin(Array(6).fill(""));
        setStatus("idle");
        // Focus kembali ke kotak pertama
        if (inputRefs.current[0]) {
          inputRefs.current[0].focus();
        }
      }, 1200);
    }
  };

  const handleChange = (value: string, index: number) => {
    // Hanya perbolehkan satu digit angka
    const digit = value.replace(/[^0-9]/g, "");
    if (!digit) {
      // Jika di-backspace oleh native keyboard (membersihkan isi kotak)
      const newPin = [...pin];
      newPin[index] = "";
      setPin(newPin);
      return;
    }

    const newPin = [...pin];
    newPin[index] = digit;
    setPin(newPin);

    // Pindah fokus ke kotak berikutnya jika belum selesai
    if (index < 5) {
      if (inputRefs.current[index + 1]) {
        inputRefs.current[index + 1]?.focus();
      }
    }

    // Jika seluruh kotak terisi, jalankan pengecekan
    if (newPin.every((val) => val !== "")) {
      checkPin(newPin);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Backspace") {
      // Jika kotak saat ini kosong dan user menekan backspace, kosongkan & pindah fokus ke kotak sebelumnya
      if (!pin[index] && index > 0) {
        const newPin = [...pin];
        newPin[index - 1] = "";
        setPin(newPin);
        if (inputRefs.current[index - 1]) {
          inputRefs.current[index - 1]?.focus();
        }
      } else {
        const newPin = [...pin];
        newPin[index] = "";
        setPin(newPin);
      }
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").trim();
    
    // Pastikan yang di-paste berupa 6 digit angka
    if (/^\d{6}$/.test(pastedData)) {
      const digits = pastedData.split("");
      setPin(digits);
      checkPin(digits);
    }
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.35,
        delayChildren: 0.2,
      },
    },
  };

  const childVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.1, 0.25, 1] as const,
      },
    },
  };

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-b from-primary-bg via-secondary-bg to-primary-bg overflow-hidden px-6 text-center select-none">
      {/* Background Particles */}
      <FloatingParticles />

      {/* Hero Content */}
      <motion.div
        className="relative z-10 flex flex-col items-center max-w-[430px] w-full"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* PIN verification Block */}
        <motion.div 
          className="flex flex-col items-center" 
          variants={childVariants}
        >
          <label className="text-xs tracking-[0.2em] text-text-accent/75 uppercase font-body mb-5 select-none font-medium">
            Enter Your Birthday
          </label>

          {/* OTP 6-Digit Grid */}
          <motion.div 
            className="flex gap-2 justify-center"
            animate={status === "error" ? { x: [-8, 8, -6, 6, -3, 3, 0] } : { x: 0 }}
            transition={{ duration: 0.4 }}
          >
            {pin.map((val, index) => (
              <input
                key={index}
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                type="password"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={1}
                value={val}
                onChange={(e) => handleChange(e.target.value, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                onPaste={index === 0 ? handlePaste : undefined}
                className={`w-11 h-11 md:w-12 md:h-12 text-center text-lg font-semibold rounded-xl border transition-all duration-300 outline-none select-text
                  ${status === "error" ? "border-red-400 bg-red-50/50 text-red-600 shadow-sm" : ""}
                  ${status === "success" ? "border-accent bg-accent/15 text-text-accent shadow-sm" : ""}
                  ${status === "idle" ? "border-text-accent/25 focus:border-accent focus:bg-accent/5 text-text-accent bg-white/70 shadow-soft" : ""}
                `}
                placeholder="○"
              />
            ))}
          </motion.div>

          {/* Verification Feedback Messages */}
          <div className="h-12 mt-6">
            <AnimatePresence mode="wait">
              {status === "error" && (
                <motion.div
                  key="error"
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-red-500 font-body text-xs leading-normal"
                >
                  <p className="font-semibold">Salah Dong,</p>
                  <p className="opacity-90">Masukan Birthday yang Benar</p>
                </motion.div>
              )}
              {status === "success" && (
                <motion.p
                  key="success"
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-text-accent font-body text-sm font-semibold tracking-wider animate-pulse"
                >
                  Unlocking...
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>

      {/* Floating Scroll Indicator */}
      <ScrollIndicator />

      {/* Fullscreen White Fade Overlay */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            className="fixed inset-0 bg-white z-50 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1, 0] }}
            transition={{
              times: [0, 0.45, 0.55, 1],
              duration: 1.0,
              ease: "easeInOut",
            }}
            onAnimationComplete={() => setIsTransitioning(false)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
