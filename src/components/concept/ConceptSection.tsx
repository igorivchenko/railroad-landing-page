import { motion } from 'motion/react';
import { features, partners } from '@/data';
import FeatureCard from './FeatureCard';

export default function ConceptSection() {
  return (
    <motion.section
      id="concept"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-120px' }}
      transition={{ duration: 0.8 }}
      className="w-full max-w-7xl mx-auto px-6 py-20 md:py-32 border-t border-white/5"
    >
      {/* Headline */}
      <div className="max-w-4xl mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="font-serif italic text-3xl sm:text-4xl md:text-5xl lg:text-[54px] leading-[1.15] text-white tracking-tight select-none"
        >
          L’Étoile is built on a simple idea:{' '}
          <span className="font-sans not-italic text-white/50">travel should feel clear,</span> not
          overwhelming. <span className="font-sans not-italic text-white/50">We focus on how</span>{' '}
          real journeys unfold.
        </motion.h2>
      </div>

      {/* Feature Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
        {features.map((feature, idx) => (
          <FeatureCard key={feature.id} feature={feature} delay={0.1 * (idx + 1)} />
        ))}
      </div>

      {/* Brand Logos */}
      <div className="w-full border-t border-white/5 pt-16 text-center">
        <p className="font-sans text-xs uppercase tracking-[0.25em] text-white/30 mb-10 select-none">
          Trusted by Elite Partners
        </p>
        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 md:gap-x-20 opacity-40 hover:opacity-70 transition-opacity duration-300 select-none">
          {partners.map(partner => (
            <span key={partner.name} className={partner.className}>
              {partner.name}
            </span>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
