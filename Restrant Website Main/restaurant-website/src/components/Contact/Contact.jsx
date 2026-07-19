import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import Container from '../Common/Container';
import SectionHeader from '../Common/SectionHeader';

const contactInfo = [
  { icon: MapPin, title: 'Address', content: '123 Gourmet Avenue, Culinary District, NY 10012' },
  { icon: Phone, title: 'Phone', content: '+1 (234) 567-890' },
  { icon: Mail, title: 'Email', content: 'hello@savoria.com' },
  { icon: Clock, title: 'Hours', content: 'Mon - Sun: 11:00 AM - 11:00 PM' },
];

const Contact = () => {
  return (
    <section id="contact" className="py-16 md:py-24 lg:py-32 bg-white">
      <Container>
        <SectionHeader
          label="Contact"
          heading="Visit Us"
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="grid sm:grid-cols-2 gap-8"
          >
            {contactInfo.map((item) => (
              <div key={item.title}>
                <div className="flex items-center gap-3 mb-3">
                  <item.icon size={18} className="text-[#C9A227]" strokeWidth={1.5} />
                  <h3 className="text-xs font-body font-medium tracking-[0.2em] uppercase text-[#8A8A8A]">{item.title}</h3>
                </div>
                <p className="text-[#4A4A4A] text-sm leading-[1.7]">{item.content}</p>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            className="h-[400px] lg:h-auto border border-[#E5E5E5]"
          >
            <iframe
              title="Savoria Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1422937950147!2d-73.98731968482413!3d40.75889497932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default Contact;
