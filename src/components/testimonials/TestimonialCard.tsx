import { motion } from 'motion/react';
import { MessageSquare } from 'lucide-react';
import { Testimonial } from '@/types';

interface TestimonialCardProps {
  testimonial: Testimonial;
  delay: number;
}

export default function TestimonialCard({ testimonial, delay }: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8, delay }}
      className="group relative bg-white/2 border border-white/10 hover:border-white/20 rounded-[24px] p-8 flex flex-col justify-between transition-all duration-300 min-h-[220px]"
    >
      <div className="absolute top-6 right-8 text-white/10 group-hover:text-white/20 transition-colors duration-300">
        <MessageSquare className="w-8 h-8 stroke-[1.5]" />
      </div>
      <p className="font-sans text-white/80 text-sm sm:text-base leading-relaxed mb-8 select-none font-light italic">
        {testimonial.quote}
      </p>
      <div>
        <h4 className="font-sans text-sm font-semibold text-white">{testimonial.author}</h4>
        <p className="font-sans text-xs text-white/40 font-light mt-0.5">{testimonial.country}</p>
      </div>
    </motion.div>
  );
}
