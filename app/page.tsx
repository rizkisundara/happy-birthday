"use client";

import { useState, useEffect } from "react";
import LoadingScreen from "@/components/LoadingScreen";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Gallery from "@/components/Gallery";
import Quote from "@/components/Quote";
import Wish from "@/components/Wish";
import Footer from "@/components/Footer";
import MusicPlayer from "@/components/MusicPlayer";
import { AnimatePresence } from "framer-motion";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [isOpened, setIsOpened] = useState(false);

  // Smooth scroll ke section Intro ketika tombol Open diklik
  useEffect(() => {
    if (isOpened) {
      // Memberikan sedikit delay agar elemen DOM #intro sudah dimuat penuh
      const timer = setTimeout(() => {
        const introElement = document.getElementById("intro");
        if (introElement) {
          introElement.scrollIntoView({ behavior: "smooth" });
        }
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [isOpened]);

  return (
    <main className="relative min-h-screen bg-primary-bg overflow-x-hidden">
      {/* 1. Loading Screen */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Konten Utama */}
      {!isLoading && (
        <>
          {/* 2. Hero Section */}
          <Hero onOpen={() => setIsOpened(true)} />

          {/* Sisa section lainnya hanya dimuat setelah tombol Open ditekan */}
          {isOpened && (
            <>
              {/* 3. Intro Section */}
              <Intro />

              {/* 4. Gallery Section */}
              <Gallery />

              {/* 5. Quote Section */}
              <Quote />

              {/* 5.5. Wish Section */}
              <Wish />

              {/* 6. Footer Section */}
              <Footer />

              {/* 7. Floating Music Player */}
              <MusicPlayer />
            </>
          )}
        </>
      )}
    </main>
  );
}
