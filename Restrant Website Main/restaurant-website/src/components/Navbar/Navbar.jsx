import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Instagram, Facebook } from 'lucide-react';
import { navLinks } from '../../data/navLinks';
import { Link, useLocation } from 'react-router-dom';

/* ── Drawer links: desktop nav + Reservations ─────────────────── */
const drawerLinks = [
  ...navLinks,
  { id: 6, name: 'Reservations', path: '/contact' },
];

/* ── Media Query Hook ─────────────────────────────────────────── */
function useMediaQuery(query) {
  const [matches, setMatches] = useState(() =>
    window.matchMedia(query).matches,
  );

  useEffect(() => {
    const mq = window.matchMedia(query);
    const handler = (e) => setMatches(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, [query]);

  return matches;
}

/* ═══════════════════════════════════════════════════════════════ */
const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const location = useLocation();

  /* ── Scroll detection ──────────────────────────────────────────── */
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /* ── Close drawer when crossing to desktop ─────────────────────── */
  useEffect(() => {
    if (isDesktop) setMobileMenuOpen(false);
  }, [isDesktop]);

  /* ── Lock body scroll while drawer is open ─────────────────────── */
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  /* ── Helpers ───────────────────────────────────────────────────── */
  const isActive = useCallback(
    (path) => {
      if (path.startsWith('/#')) {
        return (
          location.pathname === '/' && location.hash === path.slice(1)
        );
      }
      return location.pathname === path;
    },
    [location.pathname, location.hash],
  );

  const closeMobileMenu = () => setMobileMenuOpen(false);

  /* ── Token classes ─────────────────────────────────────────────── */
  const headerBg = isScrolled
    ? 'bg-white/95 backdrop-blur-sm shadow-sm'
    : 'bg-transparent';

  const logoColor = isScrolled ? 'text-[#222222]' : 'text-white';

  const mobileIconColor = mobileMenuOpen
    ? 'text-[#222222]'
    : isScrolled
      ? 'text-[#222222]'
      : 'text-white';

  const desktopLinkColor = isScrolled
    ? 'text-[#4A4A4A] hover:text-[#222222]'
    : 'text-white hover:text-white/80';

  const reserveBtnDesktop = isScrolled
    ? 'btn-luxury btn-luxury--charcoal h-[52px] px-8'
    : 'btn-luxury btn-luxury--white h-[52px] px-8';

  /* ── Render ────────────────────────────────────────────────────── */
  return (
    <>
      {/* ─── Header Bar ─────────────────────────────────────────── */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-500 ${headerBg}`}
      >
        <nav className="max-w-[1200px] mx-auto px-5 lg:px-16 h-[72px] lg:h-20 grid grid-cols-[auto_1fr_auto] items-center">
          {/* ── Logo ──────────────────────────────────────────────── */}
          <Link
            to="/"
            className={`font-heading text-[32px] lg:text-[28px] tracking-wide transition-colors duration-500 ${logoColor}`}
          >
            Savoria
          </Link>

          {/* ═══ Desktop Layout ════════════════════════════════════ */}
          {isDesktop && (
            <>
              {/* Navigation Links */}
              <ul className="flex items-center justify-center gap-10">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <Link
                      to={link.path}
                      className={`text-xs font-body font-medium tracking-[0.2em] uppercase transition-colors duration-300 ${
                        isActive(link.path)
                          ? 'text-[#C9A227]'
                          : desktopLinkColor
                      }`}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Reserve Button */}
              <Link to="/contact" className={reserveBtnDesktop}>
                Reserve Table
              </Link>
            </>
          )}

          {/* ═══ Mobile Layout ════════════════════════════════════ */}
          {!isDesktop && (
            <button
              onClick={() => setMobileMenuOpen((p) => !p)}
              className={`justify-self-end p-2 transition-colors duration-500 ${mobileIconColor}`}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X size={24} strokeWidth={1.5} />
              ) : (
                <Menu size={24} strokeWidth={1.5} />
              )}
            </button>
          )}
        </nav>
      </motion.header>

      {/* ─── Mobile Drawer ───────────────────────────────────────── */}
      <AnimatePresence>
        {mobileMenuOpen && !isDesktop && (
          <motion.div
            key="mobile-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{
              type: 'tween',
              duration: 0.4,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            className="fixed inset-0 z-50 bg-white"
          >
            <div className="flex flex-col h-full pt-[72px] px-8 overflow-y-auto">
              {/* ── Links ──────────────────────────────────────────── */}
              <div className="flex-1 flex flex-col items-center justify-center gap-8">
                {drawerLinks.map((link, index) => (
                  <motion.div
                    key={link.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.05 + index * 0.05,
                      duration: 0.3,
                    }}
                  >
                    <Link
                      to={link.path}
                      onClick={closeMobileMenu}
                      className={`font-heading text-2xl transition-colors duration-300 ${
                        isActive(link.path)
                          ? 'text-[#C9A227]'
                          : 'text-[#1A1A1A]'
                      }`}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}

                {/* ── Reserve Table Button ─────────────────────────── */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.05 + drawerLinks.length * 0.05,
                    duration: 0.3,
                  }}
                  className="mt-6 w-full max-w-[280px]"
                >
                  <Link
                    to="/contact"
                    onClick={closeMobileMenu}
                    className="btn-luxury btn-luxury--gold w-full max-w-[280px] h-[48px] text-sm"
                  >
                    Reserve Table
                  </Link>
                </motion.div>
              </div>

              {/* ── Social Icons ───────────────────────────────────── */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.3 }}
                className="flex justify-center gap-6 py-8"
              >
                <a
                  href="#"
                  aria-label="Instagram"
                  className="text-[#1A1A1A]/40 hover:text-[#C9A227] transition-colors duration-300"
                >
                  <Instagram size={20} strokeWidth={1.5} />
                </a>
                <a
                  href="#"
                  aria-label="Facebook"
                  className="text-[#1A1A1A]/40 hover:text-[#C9A227] transition-colors duration-300"
                >
                  <Facebook size={20} strokeWidth={1.5} />
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;