"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { GalleryImage } from "@/types/gallery";

interface GalleryModalProps {
  image: GalleryImage | null;
  onClose: () => void;
}

export default function GalleryModal({ image, onClose }: GalleryModalProps) {
  if (!image) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md px-4 py-8">
      {/* Click outside area to close */}
      <div className="absolute inset-0 cursor-zoom-out" onClick={onClose} />

      {/* Modal Container */}
      <motion.div
        className="relative max-w-[400px] w-full max-h-[85vh] flex flex-col items-center justify-center z-10"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute -top-14 right-2 text-white/80 hover:text-white transition-colors cursor-pointer w-11 h-11 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-sm shadow-soft"
          aria-label="Close modal"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Modal Image Box */}
        <div className="relative w-full aspect-[4/5] bg-secondary-bg/10 rounded-2xl overflow-hidden shadow-premium">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 400px) 100vw, 400px"
            className="object-contain"
            priority
          />
        </div>

        {/* Caption */}
        <motion.p
          className="text-white/90 font-body text-xs mt-4 tracking-wider text-center px-4"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          {image.alt}
        </motion.p>
      </motion.div>
    </div>
  );
}
