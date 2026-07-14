import { motion } from 'motion/react';
import { experiences } from '@/data';
import ExperienceCard from './ExperienceCard';

export default function ExperiencesSection() {
  return (
    <motion.section
      id="experiences"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-120px' }}
      transition={{ duration: 0.8 }}
      className="w-full max-w-7xl mx-auto px-6 py-20 md:py-32 border-t border-white/5"
    >
      {/* Section Header */}
      <div className="max-w-3xl mb-16">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="font-sans text-xs uppercase tracking-[0.25em] text-white/40 mb-3 select-none"
        >
          Curated Collections
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-serif italic text-3xl sm:text-4xl md:text-5xl lg:text-[54px] leading-[1.15] text-white tracking-tight select-none"
        >
          Discover the Best of Paris
        </motion.h2>
      </div>

      {/* Experience Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {experiences.map((experience, idx) => (
          <ExperienceCard
            key={experience.id}
            experience={experience}
            delay={0.1 * ((idx % 2) + 1)}
          />
        ))}
      </div>
    </motion.section>
  );
}
