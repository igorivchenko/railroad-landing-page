import { motion } from 'motion/react';
import ConsultationForm from './ConsultationForm';
import ContactInfo from './ContactInfo';

export default function ContactSection() {
  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-120px' }}
      transition={{ duration: 0.8 }}
      className="w-full max-w-7xl mx-auto px-6 py-20 md:py-32 border-t border-white/5"
    >
      <div className="flex flex-col lg:flex-row lg:justify-between items-stretch gap-8">
        <ConsultationForm />
        <ContactInfo />
      </div>
    </motion.section>
  );
}
