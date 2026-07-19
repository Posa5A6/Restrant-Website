import { motion } from 'framer-motion';
import { whyChooseUs } from '../../data/whyChooseUs';
import SectionHeader from '../Common/SectionHeader';
import Container from '../Common/Container';

const WhyChooseUs = () => {
  return (
    <section className="py-20 md:py-32 bg-white">
      <Container>
        <SectionHeader
          label="Why Choose Us"
          title="The Savoria Difference"
          description="We go beyond serving meals — we craft experiences that linger in your memory long after the last bite."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {whyChooseUs.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative p-8 rounded-3xl bg-[#F8F9FA] hover:bg-white hover:shadow-xl hover:shadow-[#FF6B35]/5 transition-all duration-500"
            >
              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl bg-white group-hover:bg-[#FF6B35] shadow-md shadow-black/5 flex items-center justify-center mb-6 transition-colors duration-500">
                <item.icon className="w-7 h-7 text-[#FF6B35] group-hover:text-white transition-colors duration-500" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-[#222222] mb-3">
                {item.title}
              </h3>
              <p className="text-[#6B7280] text-sm leading-relaxed">
                {item.description}
              </p>

              {/* Decorative Corner */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-[#FF6B35]/5 to-transparent rounded-tr-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default WhyChooseUs;
