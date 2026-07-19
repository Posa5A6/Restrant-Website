import { motion } from 'framer-motion';
import Container from '../components/Common/Container';
import PageHero from '../components/Common/PageHero';

const About = () => {
  return (
    <>
      <PageHero
        label="About Us"
        heading="Our Story"
        image="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2400&q=85"
        imageAlt="Restaurant interior"
      />

      <section className="py-16 md:py-24 lg:py-32 bg-white">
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
                  alt="Fine dining experience"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
              className="space-y-6 text-[#4A4A4A] leading-[1.7]"
            >
              <h2 className="font-heading text-[30px] md:text-[36px] lg:text-[42px] text-[#1A1A1A] leading-[1.2] tracking-[-0.3px]">
                A Legacy of Taste and Hospitality
              </h2>
              <p>
                Founded in 2008, Savoria was born from a simple belief: that fine dining should feel both exceptional and welcoming. Over the years, we have grown into one of the city's most beloved destinations for those seeking quality, atmosphere, and genuine hospitality.
              </p>
              <p>
                Our kitchen is led by a team dedicated to seasonality and craft. We source from trusted farmers and artisans, then prepare each dish with techniques refined over decades.
              </p>
              <p>
                Whether you are joining us for a celebratory dinner, a quiet evening, or a special occasion, our goal is always the same: to create a meal you will remember long after the last course.
              </p>
            </motion.div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default About;
