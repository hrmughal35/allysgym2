'use client';

import { motion } from 'framer-motion';
import { Dumbbell, Users, Award } from 'lucide-react';

const points = [
  {
    icon: Dumbbell,
    title: 'Well-Maintained Environment',
    text: 'State-of-the-art equipment, clean floors, and a disciplined space where you can focus on your goals.',
  },
  {
    icon: Users,
    title: 'Community-Driven Fitness',
    text: 'Join a community of motivated individuals. We believe in lifting each other up—literally and figuratively.',
  },
  {
    icon: Award,
    title: 'Professional Management',
    text: 'Experienced team that cares about your progress. From form checks to motivation, we’re here for you.',
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-20 md:py-28 bg-gym-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="font-display text-gym-yellow tracking-[0.2em] text-sm uppercase mb-2">
            Who We Are
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight text-white">
            ABOUT ALLY&apos;S GYM
          </h2>
          <div className="accent-line w-32 mx-auto mt-4" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="max-w-3xl mx-auto text-center text-white/80 text-lg leading-relaxed mb-16"
        >
          <p>
            Ally&apos;s Gym isn&apos;t just a place to lift weights—it&apos;s where strength meets
            discipline and community. Located in the heart of DHA Phase 1, Lahore, we&apos;ve built
            a space that reflects our values:             <strong className="text-gym-yellow">clean</strong>,{' '}
            <strong className="text-gym-yellow">professional</strong>, and{' '}
            <strong className="text-gym-yellow">motivating</strong>. Whether you&apos;re here to
            shred, build muscle, or simply stay consistent, you&apos;ll find the environment and
            support you need.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {points.map(({ icon: Icon, title, text }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-6 md:p-8 bg-gym-charcoal border border-gym-gray rounded-xl hover:border-gym-yellow/50 hover:shadow-lg hover:shadow-gym-yellow/5 transition-all card-fire-edge"
            >
              <div className="w-14 h-14 rounded-lg bg-gym-yellow/10 flex items-center justify-center mb-4">
                <Icon className="w-7 h-7 text-gym-yellow" />
              </div>
              <h3 className="font-display text-xl tracking-wide text-white mb-2">{title}</h3>
              <p className="text-white/70 leading-relaxed">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
