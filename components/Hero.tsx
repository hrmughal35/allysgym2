'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { MapPin, Star, Clock, Zap, Shield, Sparkles } from 'lucide-react';

const highlights = [
  { icon: Zap, text: 'Clean & Well-Maintained' },
  { icon: Shield, text: 'Professional Management' },
  { icon: Sparkles, text: 'Premium Equipment' },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden corner-lines"
    >
      {/* Energetic background */}
      <div className="absolute inset-0 bg-gym-mesh" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(250,204,21,0.12),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_80%_20%,rgba(250,204,21,0.06),transparent_50%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,rgba(10,10,10,0.85)_70%)]" />
      <div className="absolute bottom-0 left-0 right-0 h-1" style={{ background: 'linear-gradient(90deg, transparent, rgba(245,158,11,0.5), rgba(250,204,21,0.6), transparent)' }} />
      <div className="absolute top-0 left-0 right-0 h-px opacity-60" style={{ background: 'linear-gradient(90deg, transparent, rgba(250,204,21,0.5), transparent)' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="font-display text-gym-yellow tracking-[0.3em] text-sm md:text-base mb-4 uppercase"
          >
            DHA Phase 1 • Lahore
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-white mb-4"
          >
            <span className="text-gym-yellow text-glow">TRAIN</span>
            <br />
            <span className="tracking-widest">STRONG.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="font-display text-2xl md:text-3xl lg:text-4xl text-white/90 tracking-wider mb-2"
          >
            <span className="text-gym-yellow">LIVE </span>STRONG.
          </motion.p>
          <div className="accent-line w-40 mx-auto my-6" />

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-4 mb-10"
          >
            <div className="flex items-center gap-1.5 px-4 py-2 bg-gym-charcoal/80 border border-gym-yellow/40 rounded-full">
              <Star className="w-5 h-5 text-gym-yellow fill-gym-yellow" />
              <span className="font-display text-lg text-gym-yellow">5.0</span>
              <span className="text-white/80 text-sm">Google</span>
            </div>
            <div className="flex items-center gap-1.5 px-4 py-2 bg-gym-charcoal/80 border border-gym-gray rounded-full text-white/80">
              <Clock className="w-5 h-5 text-gym-yellow" />
              <span className="text-sm">Mon–Sat 6AM–10PM</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-wrap justify-center gap-4 mb-16"
          >
            <Link
              href="#contact"
              className="inline-flex items-center px-8 py-4 bg-gym-yellow text-gym-black font-display text-xl tracking-wider hover:bg-gym-neon transition-colors btn-energy rounded shadow-lg shadow-gym-yellow/25"
            >
              Join Now
            </Link>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Ally's+Gym+DHA+Phase+1+Lahore"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 border-2 border-gym-yellow text-gym-yellow font-display text-xl tracking-wider hover:bg-gym-yellow hover:text-gym-black transition-colors rounded"
            >
              <MapPin className="w-5 h-5" />
              Get Directions
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto"
          >
            {highlights.map(({ icon: Icon, text }, i) => (
              <div
                key={text}
                className="flex items-center justify-center gap-2 py-3 px-4 bg-gym-charcoal/60 border border-gym-gray rounded-lg card-fire-edge"
              >
                <Icon className="w-5 h-5 text-gym-yellow shrink-0" />
                <span className="text-sm text-white/90">{text}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
