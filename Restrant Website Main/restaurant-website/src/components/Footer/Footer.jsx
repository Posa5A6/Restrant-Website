import { Instagram, Facebook } from 'lucide-react';
import { navLinks } from '../../data/navLinks';
import { Link } from 'react-router-dom';
import Container from '../Common/Container';

const socialLinks = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Facebook, href: '#', label: 'Facebook' },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1A1A1A] text-white py-16 md:py-20">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10 pb-12 border-b border-white/10">
          {/* Logo */}
          <Link to="/" className="font-heading text-[28px] tracking-wide">
            Savoria
          </Link>

          {/* Navigation */}
          <nav className="flex flex-wrap gap-8 md:gap-12">
            {navLinks.map((link) => (
              <Link
                key={link.id}
                to={link.path}
                className="text-xs font-body font-medium tracking-[0.2em] uppercase text-white/60 hover:text-white transition-colors duration-300"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Social */}
          <div className="flex gap-6">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="text-white/60 hover:text-[#C9A227] transition-colors duration-300"
              >
                <social.icon size={18} strokeWidth={1.5} />
              </a>
            ))}
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-white/40 text-xs font-body tracking-wide">
          <p>&copy; {currentYear} Savoria Restaurant. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors duration-300">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors duration-300">Terms of Service</a>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
