import { motion } from 'motion/react';
import { Feature } from '@/types';

interface FeatureCardProps {
  feature: Feature;
  delay: number;
}

export default function FeatureCard({ feature, delay }: FeatureCardProps) {
  const Icon = feature.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, delay }}
      className="group bg-white/2 border border-white/10 hover:border-white/20 rounded-2xl p-8 transition-all duration-300 flex flex-col justify-between min-h-[240px]"
    >
      <div>
        <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-white group-hover:text-black transition-colors duration-300">
          <Icon className="w-6 h-6 text-white group-hover:text-black transition-colors" />
        </div>
        <h3 className="font-sans font-medium text-lg text-white mb-2 select-none">
          {feature.title}
        </h3>
        <p className="font-sans text-sm text-white/60 leading-relaxed select-none">
          {feature.description}
        </p>
      </div>
    </motion.div>
  );
}
