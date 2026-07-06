"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useScroll } from "@/hooks/useScroll";

export default function Intro() {
  const { ref, isInView } = useScroll<HTMLDivElement>({ threshold: 0.1 });

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        delay: custom * 0.2,
        ease: "easeOut" as const,
      },
    }),
  };

  return (
    <section
      id="intro"
      ref={ref}
      className="relative w-full py-20 bg-primary-bg flex flex-col items-center justify-center px-6 overflow-hidden"
    >
      <div className="max-w-[430px] w-full flex flex-col items-center">
        {/* Cover Photo */}
        <motion.div
          className="relative w-full aspect-[4/5] mb-12 rounded-[30px] overflow-hidden shadow-premium border border-text-accent/5 bg-secondary-bg"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.0, ease: "easeOut" }}
        >
          <Image
            src="/images/cover.jpg"
            alt="Cover Gug"
            fill
            sizes="(max-width: 430px) 100vw, 430px"
            className="object-cover"
            priority
          />
        </motion.div>

        {/* Birthday Greeting Message */}
        <div className="flex flex-col gap-5 text-center text-text-accent">
          <motion.h3
            className="font-heading text-2xl md:text-3xl font-normal leading-relaxed"
            custom={0}
            variants={textVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            Selamat Ulang Tahun Gug
          </motion.h3>

          <motion.p
            className="font-body text-sm leading-relaxed text-text-accent/80 font-light"
            custom={1}
            variants={textVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            Semoga di setiap langkahmu selalu dipenuhi kesehatan, kebahagiaan, rezeki yang berlimpah, dan hati yang selalu tenang.
          </motion.p>

          <motion.p
            className="font-body text-sm leading-relaxed text-text-accent/80 font-light"
            custom={2}
            variants={textVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            Semoga semua yang sedang kamu usahakan berjalan dengan lancar, setiap doa yang kamu panjatkan dikabulkan pada waktu yang terbaik, dan semoga kamu selalu dikelilingi oleh orang-orang yang menyayangimu.
          </motion.p>

          <motion.p
            className="font-body text-sm leading-relaxed text-text-accent/80 font-light"
            custom={3}
            variants={textVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            Bahagia selalu ya.
          </motion.p>

          <motion.p
            className="font-heading text-xl md:text-2xl mt-4 font-normal"
            custom={4}
            variants={textVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            Happy Birthday 🎂
          </motion.p>
        </div>
      </div>
    </section>
  );
}
