import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import Container from '../components/Common/Container';
import PageHero from '../components/Common/PageHero';

const contactDetails = [
  { icon: MapPin, title: 'Address', content: '123 Gourmet Avenue, Culinary District, NY 10012' },
  { icon: Phone, title: 'Phone', content: '+1 (234) 567-890' },
  { icon: Mail, title: 'Email', content: 'hello@savoria.com' },
  { icon: Clock, title: 'Hours', content: 'Mon - Sun: 11:00 AM - 11:00 PM' },
];

const Contact = () => {
  return (
    <>
      <PageHero
        label="Contact"
        heading="Get In Touch"
        image="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=2400&q=85"
        imageAlt="Restaurant contact"
      />

      <section id="reservations" className="py-16 md:py-24 lg:py-32 bg-white">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <h2 className="font-heading text-[24px] md:text-[30px] text-[#1A1A1A] leading-[1.2] tracking-[-0.3px] mb-8">Send a Message</h2>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-6">
                  <input
                    type="text"
                    placeholder="Name"
                    className="w-full px-0 py-3 bg-transparent border-b border-[#E5E5E5] focus:outline-none focus:border-[#C9A227] transition-colors duration-300 text-sm placeholder:text-[#8A8A8A]"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    className="w-full px-0 py-3 bg-transparent border-b border-[#E5E5E5] focus:outline-none focus:border-[#C9A227] transition-colors duration-300 text-sm placeholder:text-[#8A8A8A]"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full px-0 py-3 bg-transparent border-b border-[#E5E5E5] focus:outline-none focus:border-[#C9A227] transition-colors duration-300 text-sm placeholder:text-[#8A8A8A]"
                />
                <textarea
                  rows="4"
                  placeholder="Message"
                  className="w-full px-0 py-3 bg-transparent border-b border-[#E5E5E5] focus:outline-none focus:border-[#C9A227] transition-colors duration-300 text-sm placeholder:text-[#8A8A8A] resize-none"
                />
                <button
                  type="submit"
                  className="btn-luxury btn-luxury--charcoal gap-2"
                >
                  Send Message
                  <Send size={14} strokeWidth={1.5} />
                </button>
              </form>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
              className="grid sm:grid-cols-2 gap-8 content-start"
            >
              {contactDetails.map((item) => (
                <div key={item.title}>
                  <div className="flex items-center gap-3 mb-3">
                    <item.icon size={18} className="text-[#C9A227]" strokeWidth={1.5} />
                    <h3 className="text-xs font-body font-medium tracking-[0.2em] uppercase text-[#8A8A8A]">{item.title}</h3>
                  </div>
                  <p className="text-[#4A4A4A] text-sm leading-[1.7]">{item.content}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default Contact;
