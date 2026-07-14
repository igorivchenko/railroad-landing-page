import { motion } from 'motion/react';

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="w-full max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between text-white/40 text-xs border-t border-white/5"
    >
      <span className="mb-2 md:mb-0 select-none">
        © {new Date().getFullYear()} L'Étoile Paris. All rights reserved.
      </span>
      <div className="flex gap-6 select-none">
        <a href="#privacy" className="hover:text-white transition-colors duration-200">
          Privacy Policy
        </a>
        <a href="#terms" className="hover:text-white transition-colors duration-200">
          Terms of Service
        </a>
      </div>
    </motion.footer>
  );
}
