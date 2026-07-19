import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const EditorialQuote = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section ref={sectionRef} className="relative py-40 md:py-60 bg-[#1a1a1a] overflow-hidden">
      {/* Background image with parallax */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2400&q=85"
          alt="Culinary art"
          className="w-full h-[120%] object-cover img-luxury opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a] via-transparent to-[#1a1a1a]" />
      </motion.div>

      <div className="absolute inset-0 grain-overlay z-[2]" />

      <div className="relative z-10 w-full px-6 md:px-12 lg:px-20 xl:px-32">
        <motion.div
          style={{ opacity }}
          className="max-w-6xl"
        >
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-[10px] font-body font-medium tracking-[0.35em] uppercase text-[#C9A227] mb-10 block"
          >
            Our Philosophy
          </motion.span>

          <h2 className="font-heading text-3xl md:text-5xl lg:text-7xl xl:text-8xl text-white leading-[1.05] italic">
            <motion.span
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="block"
            >
              "We do not serve food.
            </motion.span>
            <motion.span
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.4 }}
              className="block"
            >
              We orchestrate moments
            </motion.span>
            <motion.span
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.6 }}
              className="block text-[#C9A227]"
            >
              of beauty."
            </motion.span>
          </h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-white/40 text-sm tracking-wide mt-12"
          >
            — The Savoria Philosophy
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default EditorialQuote;
