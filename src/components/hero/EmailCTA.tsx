import { motion, AnimatePresence } from 'motion/react';
import { Loader2, Check, ArrowRight } from 'lucide-react';
import { useEmailForm } from '@/hooks/useEmailForm';

export default function EmailCTA() {
  const { email, setEmail, status, handleSubmit } = useEmailForm();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
      className="w-full max-w-md md:max-w-xl mx-auto"
    >
      <AnimatePresence mode="wait">
        {status !== 'success' ? (
          <motion.form
            key="waitlist-form"
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            onSubmit={handleSubmit}
            className="w-full p-1.5 pl-5 bg-white/4 border border-white/15 rounded-full flex items-center justify-between backdrop-blur-md focus-within:border-white/30 focus-within:bg-white/6 transition-all duration-300"
          >
            <input
              type="email"
              required
              placeholder="Enter your email to explore"
              value={email}
              onChange={e => setEmail(e.target.value)}
              disabled={status === 'submitting'}
              className="bg-transparent text-white placeholder-white/40 text-sm md:text-base focus:outline-none flex-1 pr-4 py-2 font-normal disabled:opacity-50 min-w-0"
            />
            <button
              type="submit"
              disabled={status === 'submitting' || !email}
              className="bg-transparent border border-white hover:bg-white hover:text-black text-white font-medium text-xs md:text-sm px-6 py-2.5 rounded-full transition-all duration-200 shrink-0 flex items-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  Loading...
                </>
              ) : (
                <>
                  Explore Tours
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </motion.form>
        ) : (
          <motion.div
            key="success-message"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="w-full p-4 px-6 bg-white/4 border border-white/20 rounded-full flex items-center justify-center gap-3 backdrop-blur-md"
          >
            <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0">
              <Check className="w-3.5 h-3.5 text-black stroke-3" />
            </div>
            <span className="text-white text-sm md:text-base font-medium">
              Exclusive guides & itineraries are on their way to your inbox!
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
