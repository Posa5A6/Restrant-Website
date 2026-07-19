import { motion } from 'framer-motion';

const PageHero = ({ label, heading, image, imageAlt = '' }) => {
  return (
    <section className="relative h-[50vh] md:h-[60vh] min-h-[400px] flex items-center justify-center bg-[#1A1A1A]">
      <div className="absolute inset-0">
        <img
          src={image}
          alt={imageAlt}
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>
      <div className="relative z-10 text-center px-6">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-xs font-body font-medium tracking-[0.2em] uppercase text-[#C9A227] mb-4 block"
        >
          {label}
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          className="font-heading text-[36px] md:text-[48px] lg:text-[56px] leading-[1.2] tracking-[-0.5px] text-white"
        >
          {heading}
        </motion.h1>
      </div>
    </section>
  );
};

export default PageHero;
