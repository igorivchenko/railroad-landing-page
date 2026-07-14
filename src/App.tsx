import { useState, SubmitEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Compass,
  ArrowRight,
  ArrowUpRight,
  Check,
  Loader2,
  Sparkles,
  MapPin,
  Users,
  Star,
  MessageSquare,
  Mail,
  Phone,
} from 'lucide-react';
import ScrollCanvasBackground from './ScrollCanvasBackground';

export default function App() {
  const [activeRoute, setActiveRoute] = useState('Home');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [bookingName, setBookingName] = useState('');
  const [bookingEmail, setBookingEmail] = useState('');
  const [bookingPhone, setBookingPhone] = useState('');
  const [bookingStatus, setBookingStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const handleBookingSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!bookingEmail || !bookingName) return;

    setBookingStatus('submitting');
    setTimeout(() => {
      setBookingStatus('success');
    }, 1500);
  };

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email) return;

    setStatus('submitting');
    // Simulate a premium service registration delay
    setTimeout(() => {
      setStatus('success');
    }, 1200);
  };

  // Curated premium travel items
  const navItems = ['Home', 'Destinations', 'Experiences', 'Luxury Stays', 'Curated Tours'];

  return (
    <div className="min-h-screen bg-transparent text-white font-sans selection:bg-white selection:text-black flex flex-col justify-between relative">
      {/* Fixed canvas scroll-animation and preloader background */}
      <ScrollCanvasBackground />

      {/* HEADER / NAVIGATION BAR */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="w-full max-w-7xl mx-auto px-4 py-6 sm:px-6 md:px-12 flex flex-row items-center justify-between gap-4 flex-nowrap"
      >
        {/* LOGO */}
        <div id="app-logo" className="flex items-center gap-2 cursor-pointer group shrink-0">
          <Compass className="w-5 h-5 sm:w-6 sm:h-6 text-white transition-transform duration-500 group-hover:rotate-180" />
          <span className="font-semibold text-base sm:text-lg tracking-tight text-white select-none whitespace-nowrap">
            L'Étoile Paris
          </span>
        </div>

        {/* NAVIGATION PILL */}
        <nav
          id="app-nav"
          className="hidden md:flex items-center gap-1 bg-white/4 border border-white/10 px-2 py-1 rounded-full backdrop-blur-md flex-nowrap whitespace-nowrap shrink-0 relative"
        >
          {navItems.map(item => {
            const isActive = activeRoute === item;
            return (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/[^a-z0-9]/g, '')}`}
                onClick={() => setActiveRoute(item)}
                className={`relative px-4 py-1.5 text-sm font-medium rounded-full transition-colors duration-300 select-none whitespace-nowrap ${
                  isActive ? 'text-black' : 'text-white/60 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavBackground"
                    className="absolute inset-0 bg-white rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item}</span>
              </a>
            );
          })}
        </nav>

        {/* BOOK A CONSULTATION BUTTON */}
        <button
          id="btn-get-started"
          className="bg-transparent border border-white/20 hover:border-white hover:bg-white/4 text-white text-xs sm:text-sm font-medium px-4 py-2 rounded-full transition-all duration-300 active:scale-95 cursor-pointer whitespace-nowrap shrink-0"
        >
          Book Consultation
        </button>
      </motion.header>

      {/* HERO SECTION / MAIN CONTENT */}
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
      </motion.main>

      {/* SECOND SECTION: THE CONCEPT & FEATURES */}
      <motion.section
        id="concept"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-120px' }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-7xl mx-auto px-6 py-20 md:py-32 border-t border-white/5"
      >
        {/* Headline */}
        <div className="max-w-4xl mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="font-serif italic text-3xl sm:text-4xl md:text-5xl lg:text-[54px] leading-[1.15] text-white tracking-tight select-none"
          >
            L’Étoile is built on a simple idea:{' '}
            <span className="font-sans not-italic text-white/50">travel should feel clear,</span>{' '}
            not overwhelming.{' '}
            <span className="font-sans not-italic text-white/50">We focus on how</span> real
            journeys unfold.
          </motion.h2>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
          {/* Card 1: Clarity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="group bg-white/2 border border-white/10 hover:border-white/20 rounded-2xl p-8 transition-all duration-300 flex flex-col justify-between min-h-[240px]"
          >
            <div>
              <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-white group-hover:text-black transition-colors duration-300">
                <Compass className="w-6 h-6 text-white group-hover:text-black transition-colors" />
              </div>
              <h3 className="font-sans font-medium text-lg text-white mb-2 select-none">Clarity</h3>
              <p className="font-sans text-sm text-white/60 leading-relaxed select-none">
                Every detail is perfectly curated so you always know your next destination without
                secondary stress.
              </p>
            </div>
          </motion.div>

          {/* Card 2: Adaptability */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="group bg-white/2 border border-white/10 hover:border-white/20 rounded-2xl p-8 transition-all duration-300 flex flex-col justify-between min-h-[240px]"
          >
            <div>
              <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-white group-hover:text-black transition-colors duration-300">
                <Sparkles className="w-6 h-6 text-white group-hover:text-black transition-colors" />
              </div>
              <h3 className="font-sans font-medium text-lg text-white mb-2 select-none">
                Adaptability
              </h3>
              <p className="font-sans text-sm text-white/60 leading-relaxed select-none">
                Your schedule is completely fluid — our custom itineraries adjust dynamically to
                your daily rhythm.
              </p>
            </div>
          </motion.div>

          {/* Card 3: Focus */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="group bg-white/2 border border-white/10 hover:border-white/20 rounded-2xl p-8 transition-all duration-300 flex flex-col justify-between min-h-[240px]"
          >
            <div>
              <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-white group-hover:text-black transition-colors duration-300">
                <ArrowRight className="w-6 h-6 text-white group-hover:text-black transition-colors" />
              </div>
              <h3 className="font-sans font-medium text-lg text-white mb-2 select-none">Focus</h3>
              <p className="font-sans text-sm text-white/60 leading-relaxed select-none">
                Everything is seamlessly managed in the background, leaving you free to move through
                Paris without friction.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Brand Logos */}
        <div className="w-full border-t border-white/5 pt-16 text-center">
          <p className="font-sans text-xs uppercase tracking-[0.25em] text-white/30 mb-10 select-none">
            Trusted by Elite Partners
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 md:gap-x-20 opacity-40 hover:opacity-70 transition-opacity duration-300 select-none">
            <span className="font-serif tracking-[0.3em] text-lg font-light text-white whitespace-nowrap">
              RITZ PARIS
            </span>
            <span className="font-sans tracking-[0.4em] text-sm font-semibold text-white whitespace-nowrap">
              AIR FRANCE
            </span>
            <span className="font-sans tracking-[0.5em] text-base font-bold text-white whitespace-nowrap">
              CHANEL
            </span>
            <span className="font-serif tracking-[0.3em] text-lg font-medium text-white italic whitespace-nowrap">
              Dior
            </span>
            <span className="font-serif tracking-[0.2em] text-base font-light text-white whitespace-nowrap">
              LE BRISTOL
            </span>
          </div>
        </div>
      </motion.section>

      {/* THIRD SECTION: FEATURED EXPERIENCES */}
      <motion.section
        id="experiences"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-120px' }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-7xl mx-auto px-6 py-20 md:py-32 border-t border-white/5"
      >
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="font-sans text-xs uppercase tracking-[0.25em] text-white/40 mb-3 select-none"
          >
            Curated Collections
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif italic text-3xl sm:text-4xl md:text-5xl lg:text-[54px] leading-[1.15] text-white tracking-tight select-none"
          >
            Discover the Best of Paris
          </motion.h2>
        </div>

        {/* Experience Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1: Classic Paris Tour */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="group relative bg-linear-to-br from-[#0c1424] via-[#0f1d35] to-[#162a4d] border border-white/10 hover:border-white/20 rounded-[28px] p-8 sm:p-10 transition-all duration-500 h-[340px] sm:h-[380px] flex flex-col justify-between overflow-hidden cursor-pointer"
          >
            {/* Left side text / CTA info */}
            <div className="relative z-10 flex flex-col justify-between h-full w-[55%]">
              <div>
                <h3 className="font-sans font-bold text-2xl sm:text-3xl lg:text-[34px] leading-[1.1] text-white tracking-tight select-none whitespace-pre-line mb-3">
                  Classic{'\n'}Paris Tour
                </h3>
                <p className="font-sans text-xs sm:text-sm text-white/70 leading-relaxed select-none font-light">
                  Visit the Eiffel Tower, Louvre Museum, Notre-Dame, and enjoy a scenic Seine River
                  cruise.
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
                  src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80"
                  alt="Classic Paris"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                {/* Subtle dark overlay inside the floating card */}
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
              </div>
            </div>
          </motion.div>

          {/* Card 2: Romantic Escape */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="group relative bg-linear-to-br from-[#1f2a33] via-[#2a3843] to-[#364754] border border-white/10 hover:border-white/20 rounded-[28px] p-8 sm:p-10 transition-all duration-500 h-[340px] sm:h-[380px] flex flex-col justify-between overflow-hidden cursor-pointer"
          >
            {/* Left side text / CTA info */}
            <div className="relative z-10 flex flex-col justify-between h-full w-[55%]">
              <div>
                <h3 className="font-sans font-bold text-2xl sm:text-3xl lg:text-[34px] leading-[1.1] text-white tracking-tight select-none whitespace-pre-line mb-3">
                  Romantic{'\n'}Escape
                </h3>
                <p className="font-sans text-xs sm:text-sm text-white/70 leading-relaxed select-none font-light">
                  Private dinner cruise, luxury hotel, champagne tasting, and sunset views over
                  Paris.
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
                  src="https://images.unsplash.com/photo-1549144511-f099e773c147?auto=format&fit=crop&w=600&q=80"
                  alt="Romantic Escape"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                {/* Subtle dark overlay inside the floating card */}
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
              </div>
            </div>
          </motion.div>

          {/* Card 3: Food & Wine Adventure */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="group relative bg-linear-to-br from-[#0a1f13] via-[#0f2e1c] to-[#164228] border border-white/10 hover:border-white/20 rounded-[28px] p-8 sm:p-10 transition-all duration-500 h-[340px] sm:h-[380px] flex flex-col justify-between overflow-hidden cursor-pointer"
          >
            {/* Left side text / CTA info */}
            <div className="relative z-10 flex flex-col justify-between h-full w-[55%]">
              <div>
                <h3 className="font-sans font-bold text-2xl sm:text-3xl lg:text-[34px] leading-[1.1] text-white tracking-tight select-none whitespace-pre-line mb-3">
                  Food & Wine{'\n'}Adventure
                </h3>
                <p className="font-sans text-xs sm:text-sm text-white/70 leading-relaxed select-none font-light">
                  Explore traditional bakeries, local markets, Michelin-inspired restaurants, and
                  exclusive wine tastings.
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
                  src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80"
                  alt="Food & Wine"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                {/* Subtle dark overlay inside the floating card */}
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
              </div>
            </div>
          </motion.div>

          {/* Card 4: Hidden Paris */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="group relative bg-linear-to-br from-[#0e1012] via-[#161a1d] to-[#20252a] border border-white/10 hover:border-white/20 rounded-[28px] p-8 sm:p-10 transition-all duration-500 h-[340px] sm:h-[380px] flex flex-col justify-between overflow-hidden cursor-pointer"
          >
            {/* Left side text / CTA info */}
            <div className="relative z-10 flex flex-col justify-between h-full w-[55%]">
              <div>
                <h3 className="font-sans font-bold text-2xl sm:text-3xl lg:text-[34px] leading-[1.1] text-white tracking-tight select-none whitespace-pre-line mb-3">
                  Hidden{'\n'}Paris
                </h3>
                <p className="font-sans text-xs sm:text-sm text-white/70 leading-relaxed select-none font-light">
                  Walk through charming neighborhoods, secret gardens, vintage bookshops, and
                  authentic cafés loved by locals.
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
                  src="https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=600&q=80"
                  alt="Hidden Paris"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                {/* Subtle dark overlay inside the floating card */}
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* FOURTH SECTION: WHAT OUR TRAVELERS SAY */}
      <motion.section
        id="reviews"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-120px' }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-7xl mx-auto px-6 py-20 md:py-32 border-t border-white/5"
      >
        {/* Section Header with style matching previous sections */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="font-sans text-xs uppercase tracking-[0.25em] text-white/40 mb-3 select-none font-medium"
            >
              04 / Testimonials & Milestones
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-serif italic text-3xl sm:text-4xl md:text-5xl lg:text-[54px] leading-[1.1] text-white tracking-tight select-none"
            >
              Loved by Travelers Worldwide
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:max-w-sm"
          >
            <p className="font-sans text-xs sm:text-sm text-white/50 leading-relaxed font-light">
              Read firsthand stories of curated elegance, and discover the verified milestones that
              define L'Étoile Paris travel.
            </p>
          </motion.div>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {/* Testimonial 1 */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="group relative bg-white/2 border border-white/10 hover:border-white/20 rounded-[24px] p-8 flex flex-col justify-between transition-all duration-300 min-h-[220px]"
          >
            <div className="absolute top-6 right-8 text-white/10 group-hover:text-white/20 transition-colors duration-300">
              <MessageSquare className="w-8 h-8 stroke-[1.5]" />
            </div>
            <p className="font-sans text-white/80 text-sm sm:text-base leading-relaxed mb-8 select-none font-light italic">
              "Every moment was perfectly organized. We experienced Paris beyond the usual tourist
              attractions."
            </p>
            <div>
              <h4 className="font-sans text-sm font-semibold text-white">Emma & James</h4>
              <p className="font-sans text-xs text-white/40 font-light mt-0.5">United Kingdom</p>
            </div>
          </motion.div>

          {/* Testimonial 2 */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="group relative bg-white/2 border border-white/10 hover:border-white/20 rounded-[24px] p-8 flex flex-col justify-between transition-all duration-300 min-h-[220px]"
          >
            <div className="absolute top-6 right-8 text-white/10 group-hover:text-white/20 transition-colors duration-300">
              <MessageSquare className="w-8 h-8 stroke-[1.5]" />
            </div>
            <p className="font-sans text-white/80 text-sm sm:text-base leading-relaxed mb-8 select-none font-light italic">
              "The private guide made our trip unforgettable. We discovered places we would never
              have found ourselves."
            </p>
            <div>
              <h4 className="font-sans text-sm font-semibold text-white">Sofia</h4>
              <p className="font-sans text-xs text-white/40 font-light mt-0.5">Spain</p>
            </div>
          </motion.div>

          {/* Testimonial 3 */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="group relative bg-white/2 border border-white/10 hover:border-white/20 rounded-[24px] p-8 flex flex-col justify-between transition-all duration-300 min-h-[220px]"
          >
            <div className="absolute top-6 right-8 text-white/10 group-hover:text-white/20 transition-colors duration-300">
              <MessageSquare className="w-8 h-8 stroke-[1.5]" />
            </div>
            <p className="font-sans text-white/80 text-sm sm:text-base leading-relaxed mb-8 select-none font-light italic">
              "Luxury service, incredible hotels, and flawless planning from start to finish."
            </p>
            <div>
              <h4 className="font-sans text-sm font-semibold text-white">Michael</h4>
              <p className="font-sans text-xs text-white/40 font-light mt-0.5">Canada</p>
            </div>
          </motion.div>
        </div>

        {/* Stats Grid - Exactly like reference image with custom beveled/clip-path border layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Stat Card 1 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="group relative bg-white/10 hover:bg-white/15 p-px transition-all duration-300 flex flex-col h-[280px]"
            style={{
              clipPath:
                'polygon(28px 0, 100% 0, 100% calc(100% - 28px), calc(100% - 28px) 100%, 0 100%, 0 28px)',
            }}
          >
            <div
              className="bg-[#0b0c0e] w-full h-full p-8 flex flex-col justify-between relative overflow-hidden"
              style={{
                clipPath:
                  'polygon(28px 0, 100% 0, 100% calc(100% - 28px), calc(100% - 28px) 100%, 0 100%, 0 28px)',
              }}
            >
              {/* Top Row with icon container */}
              <div className="flex justify-between items-start">
                <div className="w-10 h-10 bg-white/4 border border-white/10 rounded-xl flex items-center justify-center text-white/80 group-hover:bg-white group-hover:text-black transition-all duration-300">
                  <Users className="w-5 h-5" />
                </div>
                <span className="font-sans text-[10px] tracking-wider text-white/20 uppercase select-none font-medium">
                  01
                </span>
              </div>

              {/* Huge Stat and label */}
              <div className="my-auto pt-4">
                <span className="block font-sans font-bold text-4xl lg:text-[46px] text-white tracking-tight leading-none transition-transform duration-300 group-hover:translate-x-1 select-none">
                  12,000+
                </span>
                <span className="block font-sans text-sm text-white/80 mt-2 font-medium tracking-tight select-none">
                  Happy Travelers
                </span>
              </div>

              {/* Bottom description right aligned */}
              <div className="text-right pt-3 border-t border-white/5">
                <p className="font-sans text-[11px] text-white/40 leading-none select-none font-light group-hover:text-white/60 transition-colors duration-300">
                  Memorable experiences curated
                </p>
              </div>
            </div>
          </motion.div>

          {/* Stat Card 2 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="group relative bg-white/10 hover:bg-white/15 p-px transition-all duration-300 flex flex-col h-[280px]"
            style={{
              clipPath:
                'polygon(28px 0, 100% 0, 100% calc(100% - 28px), calc(100% - 28px) 100%, 0 100%, 0 28px)',
            }}
          >
            <div
              className="bg-[#0b0c0e] w-full h-full p-8 flex flex-col justify-between relative overflow-hidden"
              style={{
                clipPath:
                  'polygon(28px 0, 100% 0, 100% calc(100% - 28px), calc(100% - 28px) 100%, 0 100%, 0 28px)',
              }}
            >
              {/* Top Row with icon container */}
              <div className="flex justify-between items-start">
                <div className="w-10 h-10 bg-white/4 border border-white/10 rounded-xl flex items-center justify-center text-white/80 group-hover:bg-white group-hover:text-black transition-all duration-300">
                  <Star className="w-5 h-5 fill-white/80 group-hover:fill-black group-hover:text-black transition-all duration-300" />
                </div>
                <span className="font-sans text-[10px] tracking-wider text-white/20 uppercase select-none font-medium">
                  02
                </span>
              </div>

              {/* Huge Stat and label */}
              <div className="my-auto pt-4">
                <span className="block font-sans font-bold text-4xl lg:text-[46px] text-white tracking-tight leading-none transition-transform duration-300 group-hover:translate-x-1 select-none">
                  4.9/5
                </span>
                <span className="block font-sans text-sm text-white/80 mt-2 font-medium tracking-tight select-none">
                  Average Rating
                </span>
              </div>

              {/* Bottom description right aligned */}
              <div className="text-right pt-3 border-t border-white/5">
                <p className="font-sans text-[11px] text-white/40 leading-none select-none font-light group-hover:text-white/60 transition-colors duration-300">
                  Unmatched luxury standards
                </p>
              </div>
            </div>
          </motion.div>

          {/* Stat Card 3 - Highlighted Solid Premium Gradient Card matching reference card 3 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="group relative bg-linear-to-br from-[#4f46e5]/40 to-[#2563eb]/40 hover:from-[#4f46e5]/60 hover:to-[#2563eb]/60 p-px transition-all duration-300 flex flex-col h-[280px]"
            style={{
              clipPath:
                'polygon(28px 0, 100% 0, 100% calc(100% - 28px), calc(100% - 28px) 100%, 0 100%, 0 28px)',
            }}
          >
            <div
              className="bg-linear-to-br from-[#4f46e5] via-[#3b82f6] to-[#2563eb] w-full h-full p-8 flex flex-col justify-between relative overflow-hidden"
              style={{
                clipPath:
                  'polygon(28px 0, 100% 0, 100% calc(100% - 28px), calc(100% - 28px) 100%, 0 100%, 0 28px)',
              }}
            >
              {/* Highlight background shine effect */}
              <div className="absolute inset-0 bg-linear-to-tr from-white/15 to-transparent opacity-50 pointer-events-none" />

              {/* Top Row with icon container */}
              <div className="flex justify-between items-start relative z-10">
                <div className="w-10 h-10 bg-white/10 border border-white/20 rounded-xl flex items-center justify-center text-white group-hover:bg-white group-hover:text-[#4f46e5] transition-all duration-300">
                  <Check className="w-5 h-5 stroke-[2.5]" />
                </div>
                <span className="font-sans text-[10px] tracking-wider text-white/50 uppercase select-none font-medium">
                  03
                </span>
              </div>

              {/* Huge Stat and label */}
              <div className="my-auto pt-4 relative z-10">
                <span className="block font-sans font-bold text-4xl lg:text-[46px] text-white tracking-tight leading-none transition-transform duration-300 group-hover:translate-x-1 select-none">
                  98%
                </span>
                <span className="block font-sans text-sm text-white/90 mt-2 font-medium tracking-tight select-none">
                  Satisfaction
                </span>
              </div>

              {/* Bottom description right aligned */}
              <div className="text-right pt-3 border-t border-white/10 relative z-10">
                <p className="font-sans text-[11px] text-white/70 leading-none select-none font-light group-hover:text-white transition-colors duration-300">
                  Based on traveler feedback
                </p>
              </div>
            </div>
          </motion.div>

          {/* Stat Card 4 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="group relative bg-white/10 hover:bg-white/15 p-px transition-all duration-300 flex flex-col h-[280px]"
            style={{
              clipPath:
                'polygon(28px 0, 100% 0, 100% calc(100% - 28px), calc(100% - 28px) 100%, 0 100%, 0 28px)',
            }}
          >
            <div
              className="bg-[#0b0c0e] w-full h-full p-8 flex flex-col justify-between relative overflow-hidden"
              style={{
                clipPath:
                  'polygon(28px 0, 100% 0, 100% calc(100% - 28px), calc(100% - 28px) 100%, 0 100%, 0 28px)',
              }}
            >
              {/* Top Row with icon container */}
              <div className="flex justify-between items-start">
                <div className="w-10 h-10 bg-white/4 border border-white/10 rounded-xl flex items-center justify-center text-white/80 group-hover:bg-white group-hover:text-black transition-all duration-300">
                  <Sparkles className="w-5 h-5" />
                </div>
                <span className="font-sans text-[10px] tracking-wider text-white/20 uppercase select-none font-medium">
                  04
                </span>
              </div>

              {/* Huge Stat and label */}
              <div className="my-auto pt-4">
                <span className="block font-sans font-bold text-4xl lg:text-[46px] text-white tracking-tight leading-none transition-transform duration-300 group-hover:translate-x-1 select-none">
                  15+
                </span>
                <span className="block font-sans text-sm text-white/80 mt-2 font-medium tracking-tight select-none">
                  Years of Experience
                </span>
              </div>

              {/* Bottom description right aligned */}
              <div className="text-right pt-3 border-t border-white/5">
                <p className="font-sans text-[11px] text-white/40 leading-none select-none font-light group-hover:text-white/60 transition-colors duration-300">
                  Deep expertise in Paris travel
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* SECTION 5: CONSULTATION & CONTACT */}
      <motion.section
        id="contact"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-120px' }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-7xl mx-auto px-6 py-20 md:py-32 border-t border-white/5"
      >
        {/* Space-between flex layout to maximize empty space in the middle */}
        <div className="flex flex-col lg:flex-row lg:justify-between items-stretch gap-8">
          {/* LEFT COLUMN: Book Your Free Consultation Form Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="bg-white/2 border border-white/10 hover:border-white/20 rounded-[28px] p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 relative overflow-hidden w-full lg:max-w-[420px] mx-auto lg:mx-0"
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
                  <h4 className="font-sans font-semibold text-white text-lg">
                    Consultation Scheduled
                  </h4>
                  <p className="font-sans text-xs text-white/60 mt-2 max-w-xs leading-relaxed font-light">
                    Our luxury travel designers will contact you within 24 hours to confirm your
                    private session.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-4 w-full">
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

          {/* RIGHT COLUMN: Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-between gap-4 w-full lg:max-w-[420px] mx-auto lg:mx-0"
          >
            {/* Info Card 1: Location */}
            <div className="group relative bg-white/2 border border-white/10 hover:border-white/20 rounded-[24px] p-6 transition-all duration-300 flex flex-col justify-between h-[115px]">
              <div className="flex justify-between items-start">
                <div className="w-8 h-8 bg-white/4 border border-white/10 rounded-lg flex items-center justify-center text-white/80 group-hover:bg-white group-hover:text-black transition-all duration-300">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="font-sans text-[9px] tracking-wider text-white/20 uppercase select-none font-medium">
                  Location
                </span>
              </div>
              <div className="pt-1">
                <h4 className="font-sans text-[10px] uppercase tracking-wider text-white/40 font-light leading-none">
                  Headquarters
                </h4>
                <p className="font-sans text-base font-medium text-white mt-1 select-all">
                  Paris, France
                </p>
              </div>
            </div>

            {/* Info Card 2: Email */}
            <div className="group relative bg-white/2 border border-white/10 hover:border-white/20 rounded-[24px] p-6 transition-all duration-300 flex flex-col justify-between h-[115px]">
              <div className="flex justify-between items-start">
                <div className="w-8 h-8 bg-white/4 border border-white/10 rounded-lg flex items-center justify-center text-white/80 group-hover:bg-white group-hover:text-black transition-all duration-300">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="font-sans text-[9px] tracking-wider text-white/20 uppercase select-none font-medium">
                  Digital
                </span>
              </div>
              <div className="pt-1">
                <h4 className="font-sans text-[10px] uppercase tracking-wider text-white/40 font-light leading-none">
                  Email Inquiries
                </h4>
                <a
                  href="mailto:hello@paristravel.com"
                  className="block font-sans text-base font-medium text-white hover:text-white/80 transition-colors mt-1 select-all"
                >
                  hello@paristravel.com
                </a>
              </div>
            </div>

            {/* Info Card 3: Phone */}
            <div className="group relative bg-white/2 border border-white/10 hover:border-white/20 rounded-[24px] p-6 transition-all duration-300 flex flex-col justify-between h-[115px]">
              <div className="flex justify-between items-start">
                <div className="w-8 h-8 bg-white/4 border border-white/10 rounded-lg flex items-center justify-center text-white/80 group-hover:bg-white group-hover:text-black transition-all duration-300">
                  <Phone className="w-4 h-4" />
                </div>
                <span className="font-sans text-[9px] tracking-wider text-white/20 uppercase select-none font-medium">
                  Direct Line
                </span>
              </div>
              <div className="pt-1">
                <h4 className="font-sans text-[10px] uppercase tracking-wider text-white/40 font-light leading-none">
                  Telephone
                </h4>
                <a
                  href="tel:+33123456789"
                  className="block font-sans text-base font-medium text-white hover:text-white/80 transition-colors mt-1 select-all"
                >
                  +33 1 23 45 67 89
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* FOOTER */}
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
    </div>
  );
}
