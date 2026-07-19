import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { dishes } from '../../data/dishes';
import Container from '../Common/Container';
import SectionHeader from '../Common/SectionHeader';

const SpecialDishes = () => {
  return (
    <section id="menu" className="py-16 md:py-24 lg:py-32 bg-[#FAFAFA]">
      <Container>
        <SectionHeader
          label="The Menu"
          heading="Signature Dishes"
          description="A selection of our most beloved creations, prepared with the finest seasonal ingredients."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {dishes.map((dish, index) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
              className="group bg-white border border-[#E5E5E5] hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-shadow duration-300"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="font-heading text-xl lg:text-[24px] text-[#1A1A1A] leading-[1.3]">{dish.name}</h3>
                  <span className="text-[#C9A227] font-medium text-sm whitespace-nowrap">${dish.price}</span>
                </div>
                <p className="text-[#4A4A4A] text-sm leading-[1.5]">
                  {dish.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
          className="text-center mt-12 md:mt-14"
        >
          <a
            href="/menu"
            className="btn-luxury btn-luxury--charcoal gap-2"
          >
            View Full Menu
            <ArrowRight size={14} strokeWidth={1.5} />
          </a>
        </motion.div>
      </Container>
    </section>
  );
};

export default SpecialDishes;
