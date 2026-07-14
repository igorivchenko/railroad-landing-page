import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Experience } from '@/types';

interface ExperienceCardProps {
  experience: Experience;
  delay: number;
}

export default function ExperienceCard({ experience, delay }: ExperienceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8, delay }}
      className={`group relative bg-linear-to-br ${experience.gradientClass} border border-white/10 hover:border-white/20 rounded-[28px] p-8 sm:p-10 transition-all duration-500 h-[340px] sm:h-[380px] flex flex-col justify-between overflow-hidden cursor-pointer`}
    >
      {/* Left side text / CTA info */}
      <div className="relative z-10 flex flex-col justify-between h-full w-[55%]">
        <div>
          <h3 className="font-sans font-bold text-2xl sm:text-3xl lg:text-[34px] leading-[1.1] text-white tracking-tight select-none whitespace-pre-line mb-3">
            {experience.title}
          </h3>
          <p className="font-sans text-xs sm:text-sm text-white/70 leading-relaxed select-none font-light">
            {experience.description}
          </p>
        </div>

        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-white/50 group-hover:text-white transition-all duration-300 select-none">
            <ArrowUpRight className="w-4 h-4 text-white/50 group-hover:text-white transition-all duration-300" />
            <span>Learn More</span>
          </div>
        </div>
      </div>

      {/* Right side floating photo graphic */}
      <div className="absolute -right-6 -bottom-6 w-[45%] h-[90%] pointer-events-none select-none">
        <div className="w-full h-full rounded-2xl overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.5)] border border-white/10 transition-all duration-700 ease-out transform rotate-12 translate-y-4 group-hover:rotate-6 group-hover:-translate-y-2 group-hover:-translate-x-1 group-hover:scale-105">
          <img
            src={experience.imageUrl}
            alt={experience.imageAlt}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          {/* Subtle dark overlay inside the floating card */}
          <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
        </div>
      </div>
    </motion.div>
  );
}
