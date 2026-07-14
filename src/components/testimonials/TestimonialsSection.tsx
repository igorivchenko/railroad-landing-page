import { motion } from 'motion/react';
import { testimonials, stats } from '@/data';
import TestimonialCard from './TestimonialCard';
import StatCard from './StatCard';

export default function TestimonialsSection() {
  return (
    <motion.section
      id="reviews"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-120px' }}
      transition={{ duration: 0.8 }}
      className="w-full max-w-7xl mx-auto px-6 py-20 md:py-32 border-t border-white/5"
    >
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="font-sans text-xs uppercase tracking-[0.25em] text-white/40 mb-3 select-none font-medium"
          >
            04 / Testimonials & Milestones
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif italic text-3xl sm:text-4xl md:text-5xl lg:text-[54px] leading-[1.1] text-white tracking-tight select-none"
          >
            Loved by Travelers Worldwide
          </motion.h2>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:max-w-sm"
        >
          <p className="font-sans text-xs sm:text-sm text-white/50 leading-relaxed font-light">
            Read firsthand stories of curated elegance, and discover the verified milestones that
            define L'Étoile Paris travel.
          </p>
        </motion.div>
      </div>

      {/* Testimonials Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {testimonials.map((testimonial, idx) => (
          <TestimonialCard key={testimonial.id} testimonial={testimonial} delay={0.1 * (idx + 1)} />
        ))}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => {
          const indexNum = `0${idx + 1}`;
          return <StatCard key={stat.id} stat={stat} index={indexNum} delay={0.1 * (idx + 1)} />;
        })}
      </div>
    </motion.section>
  );
}
