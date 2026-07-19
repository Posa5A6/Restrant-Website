import { motion } from 'framer-motion';
import { Star, ChevronDown } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-[#1A1A1A]">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2400&q=90"
          alt="Luxury restaurant interior with elegant table settings"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[800px] mx-auto px-6 text-center">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
          className="mb-8"
        >
          <span className="font-heading text-4xl md:text-5xl text-white tracking-wide">Savoria</span>
        </motion.div>

        {/* Gold Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
          className="w-16 h-px bg-[#C9A227] mx-auto mb-8"
        />

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease: 'easeOut' }}
          className="font-heading text-[36px] md:text-[48px] lg:text-[56px] text-white leading-[1.2] tracking-[-0.5px] mb-6"
        >
          A Culinary Experience Worth Remembering
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6, ease: 'easeOut' }}
          className="font-body text-base md:text-lg text-white/80 leading-[1.7] max-w-[600px] mx-auto mb-10"
        >
          Experience refined dining where every dish is crafted with passion and every visit becomes an unforgettable memory.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7, ease: 'easeOut' }}
          className="flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-6 mb-12"
        >
          <a
            href="/contact"
            className="btn-luxury btn-luxury--white w-full max-w-[280px] lg:w-auto lg:max-w-none"
          >
            Reserve Table
          </a>
          <a
            href="/menu"
            className="btn-luxury btn-luxury--white w-full max-w-[280px] lg:w-auto lg:max-w-none"
            style={{ borderColor: 'rgba(255,255,255,0.5)' }}
          >
            Explore Menu
          </a>
        </motion.div>

        {/* Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8, ease: 'easeOut' }}
          className="flex flex-wrap items-center justify-center gap-6 md:gap-10 text-white/70"
        >
          <div className="flex items-center gap-2">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={12} className="fill-[#C9A227] text-[#C9A227]" strokeWidth={1.5} />
              ))}
            </div>
            <span className="text-sm font-medium text-white">4.9</span>
          </div>
          <span className="text-xs font-body font-medium tracking-[0.2em] uppercase">Michelin Inspired</span>
          <span className="text-xs font-body font-medium tracking-[0.2em] uppercase">Open Daily</span>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1, ease: 'easeOut' }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/50 hover:text-white transition-colors duration-300"
        aria-label="Scroll to about section"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={24} strokeWidth={1} />
        </motion.div>
      </motion.a>
    </section>
  );
};

export default Hero;
