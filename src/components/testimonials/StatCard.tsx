import { motion } from 'motion/react';
import { Stat } from '@/types';

interface StatCardProps {
  stat: Stat;
  index: string; // "01", "02", "03", "04"
  delay: number;
}

export default function StatCard({ stat, index, delay }: StatCardProps) {
  const Icon = stat.icon;

  const clipPathStyle = {
    clipPath:
      'polygon(28px 0, 100% 0, 100% calc(100% - 28px), calc(100% - 28px) 100%, 0 100%, 0 28px)',
  };

  if (stat.isHighlighted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay }}
        className="group relative bg-linear-to-br from-[#4f46e5]/40 to-[#2563eb]/40 hover:from-[#4f46e5]/60 hover:to-[#2563eb]/60 p-px transition-all duration-300 flex flex-col h-[280px]"
        style={clipPathStyle}
      >
        <div
          className="bg-linear-to-br from-[#4f46e5] via-[#3b82f6] to-[#2563eb] w-full h-full p-8 flex flex-col justify-between relative overflow-hidden"
          style={clipPathStyle}
        >
          {/* Highlight background shine effect */}
          <div className="absolute inset-0 bg-linear-to-tr from-white/15 to-transparent opacity-50 pointer-events-none" />

          {/* Top Row with icon container */}
          <div className="flex justify-between items-start relative z-10">
            <div className="w-10 h-10 bg-white/10 border border-white/20 rounded-xl flex items-center justify-center text-white group-hover:bg-white group-hover:text-[#4f46e5] transition-all duration-300">
              <Icon className="w-5 h-5 stroke-[2.5]" />
            </div>
            <span className="font-sans text-[10px] tracking-wider text-white/50 uppercase select-none font-medium">
              {index}
            </span>
          </div>

          {/* Huge Stat and label */}
          <div className="my-auto pt-4 relative z-10">
            <span className="block font-sans font-bold text-4xl lg:text-[46px] text-white tracking-tight leading-none transition-transform duration-300 group-hover:translate-x-1 select-none">
              {stat.number}
            </span>
            <span className="block font-sans text-sm text-white/95 mt-2 font-medium tracking-tight select-none">
              {stat.label}
            </span>
          </div>

          {/* Bottom description right aligned */}
          <div className="text-right pt-3 border-t border-white/10 relative z-10">
            <p className="font-sans text-[11px] text-white/70 leading-none select-none font-light group-hover:text-white transition-colors duration-300">
              {stat.description}
            </p>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="group relative bg-white/10 hover:bg-white/15 p-px transition-all duration-300 flex flex-col h-[280px]"
      style={clipPathStyle}
    >
      <div
        className="bg-[#0b0c0e] w-full h-full p-8 flex flex-col justify-between relative overflow-hidden"
        style={clipPathStyle}
      >
        {/* Top Row with icon container */}
        <div className="flex justify-between items-start">
          <div className="w-10 h-10 bg-white/4 border border-white/10 rounded-xl flex items-center justify-center text-white/80 group-hover:bg-white group-hover:text-black transition-all duration-300">
            <Icon className="w-5 h-5" />
          </div>
          <span className="font-sans text-[10px] tracking-wider text-white/20 uppercase select-none font-medium">
            {index}
          </span>
        </div>

        {/* Huge Stat and label */}
        <div className="my-auto pt-4">
          <span className="block font-sans font-bold text-4xl lg:text-[46px] text-white tracking-tight leading-none transition-transform duration-300 group-hover:translate-x-1 select-none">
            {stat.number}
          </span>
          <span className="block font-sans text-sm text-white/80 mt-2 font-medium tracking-tight select-none">
            {stat.label}
          </span>
        </div>

        {/* Bottom description right aligned */}
        <div className="text-right pt-3 border-t border-white/5">
          <p className="font-sans text-[11px] text-white/40 leading-none select-none font-light group-hover:text-white/60 transition-colors duration-300">
            {stat.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
