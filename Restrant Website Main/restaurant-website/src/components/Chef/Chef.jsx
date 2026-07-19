import { motion } from 'framer-motion';
import Container from '../Common/Container';

const Chef = () => {
  return (
    <section id="chef" className="py-16 md:py-24 lg:py-32 bg-[#FAFAFA]">
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            className="order-2 lg:order-1"
          >
            <span className="text-xs font-body font-medium tracking-[0.2em] uppercase text-[#C9A227] mb-4 block">
              Executive Chef
            </span>
            <h2 className="font-heading text-[30px] md:text-[36px] lg:text-[42px] text-[#1A1A1A] leading-[1.2] tracking-[-0.3px] mb-6">
              Antonio Rossi
            </h2>
            <div className="space-y-4 text-[#4A4A4A] leading-[1.7] mb-8">
              <p>
                With over twenty years of experience in the world's finest kitchens, Chef Antonio brings a quiet confidence and relentless attention to detail to every dish at Savoria.
              </p>
              <p>
                His cooking honors the ingredients above all else — letting seasonality, quality, and technique speak for themselves.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {['Michelin Star Chef', 'James Beard Award', "World's 50 Best"].map((award) => (
                <span
                  key={award}
                  className="text-xs font-body tracking-[0.15em] uppercase text-[#8A8A8A] px-4 py-2 border border-[#E5E5E5]"
                >
                  {award}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="order-1 lg:order-2"
          >
            <div className="aspect-[4/5] overflow-hidden group">
              <img
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=900&q=85"
                alt="Executive Chef Antonio Rossi"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default Chef;
