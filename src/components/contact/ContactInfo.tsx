import { motion } from 'motion/react';
import { contactInfoDetails } from '@/data';

export default function ContactInfo() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8 }}
      className="flex flex-col justify-between gap-4 w-full lg:max-w-[420px] mx-auto lg:mx-0"
    >
      {contactInfoDetails.map(info => {
        const Icon = info.icon;
        const upperLabel =
          info.id === 'location' ? 'Location' : info.id === 'email' ? 'Digital' : 'Direct Line';

        return (
          <div
            key={info.id}
            className="group relative bg-white/2 border border-white/10 hover:border-white/20 rounded-[24px] p-6 transition-all duration-300 flex flex-col justify-between h-[115px]"
          >
            <div className="flex justify-between items-start">
              <div className="w-8 h-8 bg-white/4 border border-white/10 rounded-lg flex items-center justify-center text-white/80 group-hover:bg-white group-hover:text-black transition-all duration-300">
                <Icon className="w-4 h-4" />
              </div>
              <span className="font-sans text-[9px] tracking-wider text-white/20 uppercase select-none font-medium">
                {upperLabel}
              </span>
            </div>
            <div className="pt-1">
              <h4 className="font-sans text-[10px] uppercase tracking-wider text-white/40 font-light leading-none">
                {info.label}
              </h4>
              {info.type === 'text' ? (
                <p className="font-sans text-base font-medium text-white mt-1 select-all">
                  {info.value}
                </p>
              ) : (
                <a
                  href={info.href}
                  className="block font-sans text-base font-medium text-white hover:text-white/80 transition-colors mt-1 select-all"
                >
                  {info.value}
                </a>
              )}
            </div>
          </div>
        );
      })}
    </motion.div>
  );
}
