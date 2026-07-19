import { motion } from 'framer-motion';
import { galleryImages } from '../../data/gallery';
import Container from '../Common/Container';
import SectionHeader from '../Common/SectionHeader';

const Gallery = () => {
  return (
    <section id="gallery" className="py-16 md:py-24 lg:py-32 bg-white">
      <Container>
        <SectionHeader
          label="Gallery"
          heading="Moments at Savoria"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
              className={`group overflow-hidden ${
                index === 0 ? 'md:col-span-2 lg:col-span-2 aspect-[16/9]' : 'aspect-square'
              }`}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Gallery;
