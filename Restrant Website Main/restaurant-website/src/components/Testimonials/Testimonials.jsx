import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '../../data/testimonials';
import Container from '../Common/Container';
import SectionHeader from '../Common/SectionHeader';

const Testimonials = () => {
  return (
    <section className="py-16 md:py-24 lg:py-32 bg-[#FAFAFA]">
      <Container>
        <SectionHeader
          label="Testimonials"
          heading="What Our Guests Say"
        />

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
              className="bg-white border border-[#E5E5E5] p-8 md:p-10"
            >
              <Quote size={24} className="text-[#C9A227] mb-6" strokeWidth={1.5} />
              <div className="flex gap-1 mb-5">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={12} className="fill-[#C9A227] text-[#C9A227]" strokeWidth={1.5} />
                ))}
              </div>
              <p className="text-[#4A4A4A] leading-[1.7] mb-8">
                "{testimonial.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="font-heading text-base text-[#1A1A1A]">{testimonial.name}</p>
                  <p className="text-xs text-[#8A8A8A]">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Testimonials;
