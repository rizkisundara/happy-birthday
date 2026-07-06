"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { galleryImages } from "@/lib/gallery";
import { GalleryImage } from "@/types/gallery";
import GalleryModal from "./GalleryModal";
import { useScroll } from "@/hooks/useScroll";

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const { ref: headingRef, isInView: headingInView } = useScroll<HTMLHeadingElement>({ threshold: 0.1 });

  return (
    <section className="relative w-full py-20 bg-secondary-bg flex flex-col items-center justify-center px-6 overflow-hidden">
      <div className="max-w-[430px] w-full flex flex-col items-center">
        {/* Gallery Title */}
        <motion.h3
          ref={headingRef}
          className="font-heading text-2xl md:text-3xl font-normal text-text-accent mb-10 tracking-wide text-center"
          initial={{ opacity: 0, y: 15 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
           
        </motion.h3>

        {/* Masonry Layout using CSS Columns */}
        <div className="columns-2 gap-4 w-full">
          {galleryImages.map((img) => (
            <motion.div
              key={img.id}
              onClick={() => setSelectedImage(img)}
              className="break-inside-avoid mb-4 relative overflow-hidden rounded-2xl border border-text-accent/5 shadow-soft cursor-pointer group bg-primary-bg"
              initial={{ opacity: 0, y: 25, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              whileTap={{ scale: 0.98 }}
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={300}
                height={400}
                sizes="(max-width: 430px) 50vw, 200px"
                className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox / Modal */}
      <AnimatePresence>
        {selectedImage && (
          <GalleryModal
            image={selectedImage}
            onClose={() => setSelectedImage(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
