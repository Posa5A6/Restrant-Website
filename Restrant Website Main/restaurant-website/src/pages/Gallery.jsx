import { motion } from 'framer-motion';
import { galleryImages } from '../data/gallery';
import Container from '../components/Common/Container';
import PageHero from '../components/Common/PageHero';

const Gallery = () => {
  return (
    <>
      <PageHero
        label="Gallery"
        heading="Moments at Savoria"
        image="https://images.unsplash.com/photo-1550966871-3ed3c47e2ce2?auto=format&fit=crop&w=2400&q=85"
        imageAlt="Restaurant gallery"
      />

      <section className="py-16 md:py-24 lg:py-32 bg-white">
        <Container>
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
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </motion.div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
};

export default Gallery;
