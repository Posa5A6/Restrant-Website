import { motion } from 'framer-motion';
import { diningExperience } from '../../data/diningExperience';
import Container from '../Common/Container';
import SectionHeader from '../Common/SectionHeader';

const DiningExperience = () => {
  const featured = diningExperience.slice(0, 3);

  return (
    <section id="experience" className="py-16 md:py-24 lg:py-32 bg-white">
      <Container>
        <SectionHeader
          label="The Experience"
          heading="Beyond the Plate"
          description="Every visit to Savoria is shaped by thoughtful details, from the ambiance to the final pour."
        />

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {featured.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
              className="text-center group"
            >
              <div className="aspect-[4/3] overflow-hidden mb-6">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <h3 className="font-heading text-[24px] text-[#1A1A1A] leading-[1.3] mb-3">{item.title}</h3>
              <p className="text-[#4A4A4A] text-sm leading-[1.7] max-w-sm mx-auto">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default DiningExperience;
