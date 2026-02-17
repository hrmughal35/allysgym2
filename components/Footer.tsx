'use client';

import Link from 'next/link';
import { Dumbbell } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gym-black py-10 relative">
      <div className="absolute top-0 left-0 right-0 h-1 section-line" aria-hidden />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <Link
            href="#home"
            className="flex items-center gap-2 font-display text-xl text-gym-yellow hover:text-gym-neon transition-colors"
          >
            <Dumbbell className="w-6 h-6" />
            ALLY&apos;S GYM
          </Link>
          <p className="text-white/60 text-sm text-center md:text-right">
            DHA Phase 1, Lahore • Train Strong. Live Strong.
          </p>
        </div>
        <div className="mt-6 pt-6 border-t border-gym-gray text-center text-white/50 text-sm space-y-1">
          <p>© {new Date().getFullYear()} Ally&apos;s Gym. All rights reserved.</p>
          <p>
            Developed by{' '}
            <a
              href="https://www.linkedin.com/in/welcometohassanraza/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gym-yellow hover:text-gym-neon transition-colors"
            >
              Hassan Raza
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
