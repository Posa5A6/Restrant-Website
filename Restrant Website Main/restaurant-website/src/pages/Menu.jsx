import { motion } from 'framer-motion';
import { dishes } from '../data/dishes';
import Container from '../components/Common/Container';
import PageHero from '../components/Common/PageHero';

const Menu = () => {
  return (
    <>
      <PageHero
        label="The Menu"
        heading="Culinary Offerings"
        image="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2400&q=85"
        imageAlt="Fine dining dish"
      />

      <section className="py-16 md:py-24 lg:py-32 bg-[#FAFAFA]">
        <Container>
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {dishes.map((dish, index) => (
              <motion.div
                key={dish.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
                className="bg-white border border-[#E5E5E5] overflow-hidden group"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-8">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h3 className="font-heading text-[24px] text-[#1A1A1A] leading-[1.3]">{dish.name}</h3>
                    <span className="text-[#C9A227] font-medium text-sm">${dish.price}</span>
                  </div>
                  <p className="text-[#4A4A4A] text-sm leading-[1.7]">{dish.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
};

export default Menu;
