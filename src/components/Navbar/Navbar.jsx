import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import s from './Navbar.module.css';

const NAV_LINKS = [
  { label: 'Mission',    href: '#mission' },
  { label: 'What We Do', href: '#what-we-do' },
  { label: 'Structure',  href: '#how-it-works' },
  { label: 'Vision',     href: '#vision' },
  { label: 'Future',     href: '#whats-next' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={s.wrapper} style={{ boxShadow: scrolled ? '0 2px 0 0 #000' : 'none' }}>
      <nav className={s.inner} aria-label="Primary navigation">
        <motion.a
          href="#top"
          className={s.logo}
          aria-label="CodeOdisha home"
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ y: -2, boxShadow: '8px 8px 0px 0px #000' }}
        >
          CODE<span className={s.logoAccent}>ODISHA</span>
        </motion.a>

        <ul className={s.links} role="list">
          {NAV_LINKS.map(({ label, href }, i) => (
            <motion.li
              key={href}
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.06, duration: 0.4 }}
            >
              <a href={href} className={s.link}>{label}</a>
            </motion.li>
          ))}
        </ul>

        <motion.a
          href="#get-involved"
          className={`btn btn-primary ${s.cta}`}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.45, duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
          whileHover={{ y: -2, boxShadow: '6px 6px 0px 0px #000' }}
          whileTap={{ x: 3, y: 3, boxShadow: 'none' }}
        >
          Join Us →
        </motion.a>

        <button
          className={`${s.hamburger} ${open ? s.hamburgerOpen : ''}`}
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle navigation menu"
        >
          <span className={s.bar} />
          <span className={s.bar} />
          <span className={s.bar} />
        </button>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className={s.mobileMenu} id="mobile-menu">
          <ul className={s.mobileLinks} role="list">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className={s.mobileLink}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
