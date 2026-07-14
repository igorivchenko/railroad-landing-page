import { motion } from 'motion/react';
import EmailCTA from './EmailCTA';

export default function Hero() {
  return (
    <motion.main
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.1 }}
      className="flex-1 flex flex-col items-center justify-center px-6 pt-24 pb-12 sm:pt-36 md:pt-44 md:pb-24 max-w-5xl mx-auto w-full text-center"
    >
      {/* HEADING */}
      <motion.h1
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
        id="hero-heading"
        className="text-4xl sm:text-5xl md:text-6xl lg:text-[76px] font-bold tracking-tight leading-[1.12] text-white max-w-4xl mb-8 select-none"
      >
        Experience Paris Like
        <span className="block mt-1 sm:mt-2 text-white">Never Before</span>
      </motion.h1>

      {/* SUBHEADING / DESCRIPTION */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
        id="hero-description"
        className="text-sm sm:text-base md:text-lg text-white/70 max-w-2xl mx-auto leading-relaxed mb-12 font-normal select-none"
      >
        Discover iconic landmarks, hidden cafés, luxury stays, and unforgettable experiences with
        expertly crafted journeys through the City of Light.
      </motion.p>

      {/* CTA EMAIL FORM CONTAINER */}
      <EmailCTA />
    </motion.main>
  );
}
