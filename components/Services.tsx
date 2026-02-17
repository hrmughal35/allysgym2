'use client';

import { motion } from 'framer-motion';
import {
  Dumbbell,
  Heart,
  Flame,
  TrendingUp,
  UserCheck,
} from 'lucide-react';

const services = [
  {
    icon: Dumbbell,
    title: 'Strength Training',
    description: 'Build raw power with free weights, machines, and compound movements. Perfect form, progressive overload.',
  },
  {
    icon: Heart,
    title: 'Cardio & Conditioning',
    description: 'Treadmills, bikes, and functional cardio to keep your heart strong and endurance high.',
  },
  {
    icon: Flame,
    title: 'Weight Loss Programs',
    description: 'Structured plans combining training and discipline to help you shed fat and feel confident.',
  },
  {
    icon: TrendingUp,
    title: 'Muscle Building',
    description: 'Hypertrophy-focused routines and equipment to pack on lean muscle the right way.',
  },
  {
    icon: UserCheck,
    title: 'Personal Training',
    description: 'One-on-one sessions with focused attention. Optional add-on for custom plans and accountability.',
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-20 md:py-28 bg-gym-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="font-display text-gym-yellow tracking-[0.2em] text-sm uppercase mb-2">
            What We Offer
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight text-white">
            OUR SERVICES
          </h2>
          <div className="accent-line w-32 mx-auto mt-4" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(({ icon: Icon, title, description }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group p-6 md:p-8 bg-gym-charcoal border border-gym-gray rounded-xl hover:border-gym-yellow/50 hover:shadow-lg hover:shadow-gym-yellow/10 transition-all duration-300 card-fire-edge"
            >
              <div className="w-14 h-14 rounded-lg bg-gym-yellow/10 flex items-center justify-center mb-4 group-hover:bg-gym-yellow/20 transition-colors">
                <Icon className="w-7 h-7 text-gym-yellow" />
              </div>
              <h3 className="font-display text-xl tracking-wide text-white mb-2">{title}</h3>
              <p className="text-white/70 leading-relaxed">{description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
