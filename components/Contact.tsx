'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Navigation, Send } from 'lucide-react';

const ADDRESS = "F, Commercial Area, Sector F, DHA Phase 1, Lahore, Pakistan";
const PHONE = "+92 333 4551887";

const hours = [
  { days: 'Monday – Saturday', time: '6:00 AM – 10:00 PM' },
  { days: 'Sunday', time: '8:00 AM – 8:00 PM' },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-20 md:py-28 bg-gym-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="font-display text-gym-yellow tracking-[0.2em] text-sm uppercase mb-2">
            Find Us
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight text-white">
            LOCATION & CONTACT
          </h2>
          <div className="accent-line w-32 mx-auto mt-4" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-lg bg-gym-yellow/10 flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6 text-gym-yellow" />
              </div>
              <div>
                <h3 className="font-display text-lg text-white mb-1">Address</h3>
                <p className="text-white/80">{ADDRESS}</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-lg bg-gym-yellow/10 flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6 text-gym-yellow" />
              </div>
              <div>
                <h3 className="font-display text-lg text-white mb-1">Phone</h3>
                <a href={`tel:${PHONE.replace(/\s/g, '')}`} className="text-gym-yellow hover:text-gym-neon transition-colors">
                  {PHONE}
                </a>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-lg bg-gym-yellow/10 flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6 text-gym-yellow" />
              </div>
              <div>
                <h3 className="font-display text-lg text-white mb-2">Opening Hours</h3>
                <ul className="space-y-1 text-white/80">
                  {hours.map((h) => (
                    <li key={h.days}>
                      <span className="text-gym-yellow">{h.days}:</span> {h.time}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href={`tel:${PHONE.replace(/\s/g, '')}`}
                className="inline-flex items-center gap-2 px-6 py-3 bg-gym-yellow text-gym-black font-display text-lg tracking-wider hover:bg-gym-neon transition-colors rounded btn-energy"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Ally's+Gym+DHA+Phase+1+Lahore"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-gym-yellow text-gym-yellow font-display text-lg tracking-wider hover:bg-gym-yellow hover:text-gym-black transition-colors rounded"
              >
                <Navigation className="w-5 h-5" />
                Get Directions
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-xl overflow-hidden border border-gym-gray aspect-[4/3] min-h-[280px]"
          >
            <iframe
              title="Ally's Gym Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3402.413660923!2d74.2728!3d31.4697!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919045f73ad7a3f%3A0x4a2f2c2e2c2e2c2e!2sDHA%20Phase%201%2C%20Lahore%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2spk!4v1635000000000!5m2!1sen!2spk"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="min-h-[280px]"
            />
          </motion.div>
        </div>

        {/* Membership inquiry form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16 max-w-2xl mx-auto p-6 md:p-8 bg-gym-charcoal border border-gym-gray rounded-xl"
        >
          <h3 className="font-display text-2xl text-gym-yellow mb-2">Membership Inquiry</h3>
          <p className="text-white/70 text-sm mb-6">Send us your details and we&apos;ll get back to you.</p>
          <MembershipForm />
        </motion.div>
      </div>
    </section>
  );
}

function MembershipForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="py-8 text-center text-gym-yellow font-display text-lg">
        Thanks! We&apos;ll contact you soon. You can also call or WhatsApp us directly.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm text-white/80 mb-1">Name *</label>
        <input
          id="name"
          name="name"
          type="text"
          required
          className="w-full px-4 py-3 bg-gym-black border border-gym-gray rounded-lg text-white placeholder-white/40 focus:border-gym-yellow focus:ring-1 focus:ring-gym-yellow outline-none transition"
          placeholder="Your name"
        />
      </div>
      <div>
        <label htmlFor="phone" className="block text-sm text-white/80 mb-1">Phone / WhatsApp *</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          required
          className="w-full px-4 py-3 bg-gym-black border border-gym-gray rounded-lg text-white placeholder-white/40 focus:border-gym-yellow focus:ring-1 focus:ring-gym-yellow outline-none transition"
          placeholder="+92 300 1234567"
        />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm text-white/80 mb-1">Message</label>
        <textarea
          id="message"
          name="message"
          rows={3}
          className="w-full px-4 py-3 bg-gym-black border border-gym-gray rounded-lg text-white placeholder-white/40 focus:border-gym-yellow focus:ring-1 focus:ring-gym-yellow outline-none transition resize-none"
          placeholder="Interested in membership, timings, etc."
        />
      </div>
      <button
        type="submit"
        className="inline-flex items-center gap-2 px-6 py-3 bg-gym-yellow text-gym-black font-display text-lg tracking-wider hover:bg-gym-neon transition-colors rounded btn-energy"
      >
        <Send className="w-5 h-5" />
        Send Inquiry
      </button>
    </form>
  );
}
