'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

// Strength training: same as first image (dumbbells) so it always loads when other URLs fail
const WEIGHTS_IMG = 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80';

const placeholderImages = [
  { src: WEIGHTS_IMG, alt: 'Gym interior - weights' },
  { src: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800&q=80', alt: 'Gym equipment' },
  { src: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&q=80', alt: 'Training area' },
  { src: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80', alt: 'Cardio zone' },
  { src: WEIGHTS_IMG, alt: 'Strength training' },
  { src: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=800&q=80', alt: 'Gym floor' },
];

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <section id="gallery" className="relative py-20 md:py-28 bg-gym-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="font-display text-gym-yellow tracking-[0.2em] text-sm uppercase mb-2">
            Inside the Gym
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight text-white">
            GALLERY
          </h2>
          <div className="accent-line w-32 mx-auto mt-4" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {placeholderImages.map((img, i) => (
            <motion.button
              key={`${img.src}-${i}`}
              type="button"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              onClick={() => setLightboxIndex(i)}
              className="relative aspect-[4/3] rounded-xl overflow-hidden border border-gym-gray hover:border-gym-yellow/50 focus:outline-none focus:ring-2 focus:ring-gym-yellow"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-300 hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                unoptimized
              />
              <div className="absolute inset-0 bg-gym-black/20 hover:bg-gym-black/0 transition-colors" />
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-gym-black/95 p-4"
            onClick={() => setLightboxIndex(null)}
          >
            <button
              type="button"
              aria-label="Close"
              className="absolute top-4 right-4 p-2 text-white hover:text-gym-yellow transition-colors z-10"
              onClick={() => setLightboxIndex(null)}
            >
              <X className="w-8 h-8" />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-4xl w-full aspect-video rounded-xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={placeholderImages[lightboxIndex].src}
                alt={placeholderImages[lightboxIndex].alt}
                fill
                className="object-contain"
                unoptimized
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
