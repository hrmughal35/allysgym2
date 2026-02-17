'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Abdul Ahad',
    rating: 5,
    text: 'Extremely well maintained and managed! Best gym in DHA Phase 1. Professional environment and always clean.',
  },
  {
    name: 'Sarah Khan',
    rating: 5,
    text: 'Love the vibe here. Equipment is top notch and the staff is super helpful. Highly recommend Ally\'s Gym.',
  },
  {
    name: 'Omar Hassan',
    rating: 5,
    text: 'Clean, disciplined, and motivating. Exactly what I was looking for. 5 stars without a doubt.',
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {      Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-5 h-5 text-gym-yellow fill-gym-yellow" />
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="relative py-20 md:py-28 bg-gym-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="font-display text-gym-yellow tracking-[0.2em] text-sm uppercase mb-2">
            What People Say
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight text-white">
            REVIEWS
          </h2>
          <div className="accent-line w-32 mx-auto mt-4" />
          <div className="flex items-center justify-center gap-2 mt-4">
            <Star className="w-6 h-6 text-gym-yellow fill-gym-yellow" />
            <span className="font-display text-2xl text-gym-yellow">5.0</span>
            <span className="text-white/70">Google</span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="relative p-6 md:p-8 bg-gym-charcoal border border-gym-gray rounded-xl card-fire-edge hover:border-gym-yellow/30 transition-colors"
            >
              <Quote className="absolute top-4 right-4 w-10 h-10 text-gym-yellow/20" />
              <Stars count={review.rating} />
              <p className="mt-4 text-white/90 leading-relaxed">&ldquo;{review.text}&rdquo;</p>
              <p className="mt-4 font-display text-gym-yellow tracking-wide">— {review.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
