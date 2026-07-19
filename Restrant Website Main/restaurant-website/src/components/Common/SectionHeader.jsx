import { motion } from 'framer-motion';

const SectionHeader = ({ label, heading, description, align = 'center', light = false }) => {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';
  const descriptionMaxWidth = align === 'center' ? 'max-w-xl mx-auto' : 'max-w-xl';

  return (
    <div className={`${alignClass} max-w-2xl mb-12 md:mb-16 lg:mb-20`}>
      {label && (
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-xs font-body font-medium tracking-[0.2em] uppercase block mb-4 text-[#C9A227]"
        >
          {label}
        </motion.span>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
        className={`font-heading text-[30px] md:text-[36px] lg:text-[42px] leading-[1.2] tracking-[-0.3px] mb-6 ${
          light ? 'text-white' : 'text-[#1A1A1A]'
        }`}
      >
        {heading}
      </motion.h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
          className={`font-body text-base md:text-lg leading-[1.7] ${descriptionMaxWidth} ${
            light ? 'text-white/70' : 'text-[#4A4A4A]'
          }`}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
};

export default SectionHeader;
