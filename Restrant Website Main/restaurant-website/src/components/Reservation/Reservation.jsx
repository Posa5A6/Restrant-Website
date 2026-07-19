import { motion } from 'framer-motion';
import Container from '../Common/Container';
import SectionHeader from '../Common/SectionHeader';

const Reservation = () => {
  return (
    <section
      id="reservations"
      className="relative py-24 md:py-32 lg:py-40 overflow-hidden bg-[#1A1A1A]"
    >
      <div className="absolute inset-0 z-0">
        <img
        src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2400&q=85"
        alt="Restaurant ambiance"
        loading="lazy"
        className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      <Container className="relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <SectionHeader
            label="Reservations"
            heading="Reserve Your Table"
            description="Join us for an evening of exceptional cuisine, warm hospitality, and lasting memories. We look forward to welcoming you."
            light={true}
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
          >
            <a
              href="/contact"
              className="btn-luxury btn-luxury--white"
            >
              Reserve Now
            </a>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default Reservation;
