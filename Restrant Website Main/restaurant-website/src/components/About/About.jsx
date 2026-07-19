import { motion } from 'framer-motion';
import Container from '../Common/Container';

const About = () => {
  return (
    <section id="about" className="py-16 md:py-24 lg:py-32 bg-white">
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div className="aspect-[4/5] overflow-hidden group">
              <img
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=85"
                alt="Elegant plated dish at Savoria"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            className="lg:pl-8"
          >
            <span className="text-xs font-body font-medium tracking-[0.2em] uppercase text-[#C9A227] mb-4 block">
              About Savoria
            </span>
            <h2 className="font-heading text-[30px] md:text-[36px] lg:text-[42px] text-[#1A1A1A] leading-[1.2] tracking-[-0.3px] mb-6">
              A Place Where Fine Dining Feels Like Home
            </h2>
            <div className="space-y-4 text-[#4A4A4A] leading-[1.7] mb-8">
              <p>
                For over fifteen years, Savoria has welcomed guests into an atmosphere of warmth and refinement. Our menu celebrates seasonal ingredients, classic techniques, and the belief that exceptional food brings people together.
              </p>
              <p>
                Every plate is prepared with care, every table is set with intention, and every evening is designed to be remembered.
              </p>
            </div>
            <a
              href="/about"
              className="text-xs font-body font-medium tracking-[0.15em] uppercase text-[#1A1A1A] border-b border-[#C9A227] pb-1 hover:text-[#C9A227] transition-colors duration-300"
            >
              Read Our Story
            </a>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default About;
