import { motion } from 'motion/react';
import { Loader2, Check, ArrowRight } from 'lucide-react';
import { useConsultationForm } from '@/hooks/useConsultationForm';

export default function ConsultationForm() {
  const {
    bookingName,
    setBookingName,
    bookingEmail,
    setBookingEmail,
    bookingPhone,
    setBookingPhone,
    bookingStatus,
    errorMessage,
    handleBookingSubmit,
  } = useConsultationForm();

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8 }}
      className="bg-white/2 border border-white/10 hover:border-white/20 rounded-[28px] p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 relative overflow-hidden w-full lg:max-w-105 mx-auto lg:mx-0"
    >
      {/* Background premium light accent */}
      <div className="absolute -top-40 -left-40 w-80 h-80 bg-white/2 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 flex flex-col h-full justify-center">
        {bookingStatus === 'success' ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white/3 border border-white/10 rounded-2xl p-6 text-center flex flex-col items-center justify-center py-12 w-full"
          >
            <div className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center mb-4">
              <Check className="w-6 h-6 stroke-[2.5]" />
            </div>
            <h4 className="font-sans font-semibold text-white text-lg">Consultation Scheduled</h4>
            <p className="font-sans text-xs text-white/60 mt-2 max-w-xs leading-relaxed font-light">
              Our luxury travel designers will contact you within 24 hours to confirm your private
              session.
            </p>
          </motion.div>
        ) : (
          <form onSubmit={handleBookingSubmit} className="space-y-4 w-full">
            {errorMessage && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-sans">
                {errorMessage}
              </div>
            )}
            <div>
              <label className="block text-xs uppercase tracking-wider text-white/50 mb-1.5 font-light">
                Full Name
              </label>
              <input
                type="text"
                required
                value={bookingName}
                onChange={e => setBookingName(e.target.value)}
                placeholder="Emma Watson"
                className="w-full bg-white/4 border border-white/10 hover:border-white/20 focus:border-white/40 focus:bg-white/6 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 transition-all duration-300 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-white/50 mb-1.5 font-light">
                Email Address
              </label>
              <input
                type="email"
                required
                value={bookingEmail}
                onChange={e => setBookingEmail(e.target.value)}
                placeholder="emma@example.com"
                className="w-full bg-white/4 border border-white/10 hover:border-white/20 focus:border-white/40 focus:bg-white/6 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 transition-all duration-300 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-white/50 mb-1.5 font-light">
                Phone Number (Optional)
              </label>
              <input
                type="tel"
                value={bookingPhone}
                onChange={e => setBookingPhone(e.target.value)}
                placeholder="+1 (555) 000-0000"
                className="w-full bg-white/4 border border-white/10 hover:border-white/20 focus:border-white/40 focus:bg-white/6 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 transition-all duration-300 outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={bookingStatus === 'submitting'}
              className="w-full bg-white hover:bg-white/95 text-black font-sans font-medium text-sm py-3.5 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 mt-2 cursor-pointer shadow-lg active:scale-[0.98] disabled:opacity-50"
            >
              {bookingStatus === 'submitting' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Securing Slot...</span>
                </>
              ) : (
                <>
                  <span>Request Invitation</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </motion.div>
  );
}
