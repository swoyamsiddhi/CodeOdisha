import { motion } from 'framer-motion';
import s from './Footer.module.css';
import { staggerContainer, fadeUp, VIEWPORT } from '../../animations';

const NAV_LINKS = [
  { label: 'Mission',    href: '#mission' },
  { label: 'What We Do', href: '#what-we-do' },
  { label: 'Structure',  href: '#how-it-works' },
  { label: 'Vision',     href: '#vision' },
];

const SOCIAL = [
  {
    label: 'Instagram',
    href: '#',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: '#',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="2" />
        <line x1="8" y1="11" x2="8" y2="17" />
        <line x1="8" y1="7" x2="8" y2="8" />
        <path d="M12 17v-6M16 17v-4a2 2 0 00-4 0" />
      </svg>
    ),
  },
  {
    label: 'Discord',
    href: '#',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03z" />
      </svg>
    ),
  },
];

const linkItem = {
  hidden: { opacity: 0, x: -12 },
  show:   { opacity: 1, x: 0, transition: { duration: 0.3 } },
};

export default function Footer() {
  return (
    <footer className={s.footer} role="contentinfo">
      <div className={`container ${s.inner}`}>

        <motion.div
          className={s.top}
          variants={staggerContainer(0.1, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
        >
          {/* Brand */}
          <motion.div variants={fadeUp}>
            <motion.span
              className={s.logo}
              whileHover={{ letterSpacing: '-0.01em' }}
              transition={{ duration: 0.2 }}
            >
              CODE<span className={s.logoAccent}>ODISHA</span>
            </motion.span>
            <p className={s.tagline}>
              Building Odisha&apos;s developer ecosystem,<br />
              from the ground up.
            </p>
          </motion.div>

          {/* Nav col */}
          <motion.div variants={fadeUp}>
            <p className={s.colTitle}>Navigate</p>
            <motion.ul
              className={s.colLinks}
              role="list"
              variants={staggerContainer(0.06)}
            >
              {NAV_LINKS.map(({ label, href }) => (
                <motion.li key={href} variants={linkItem}>
                  <motion.a
                    href={href}
                    className={s.colLink}
                    whileHover={{ x: 6, color: 'var(--color-secondary)' }}
                    transition={{ duration: 0.15 }}
                  >
                    {label}
                  </motion.a>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Social col */}
          <motion.div variants={fadeUp}>
            <p className={s.colTitle}>Find us online</p>
            <motion.div
              className={s.socialLinks}
              variants={staggerContainer(0.08, 0.05)}
            >
              {SOCIAL.map(({ label, href, icon }) => (
                <motion.a
                  key={label}
                  href={href}
                  className={s.socialBtn}
                  variants={linkItem}
                  aria-label={`CodeOdisha on ${label}`}
                  whileHover={{ y: -3, boxShadow: '6px 6px 0px 0px rgba(255,217,61,0.6)' }}
                  whileTap={{ x: 2, y: 2, boxShadow: 'none' }}
                  transition={{ duration: 0.1 }}
                >
                  {icon}
                  {label}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          className={s.bottom}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={VIEWPORT}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <p className={s.copy}>© 2025 CodeOdisha. Built by developers, for developers.</p>
          <motion.a
            href="#top"
            className={s.backToTop}
            aria-label="Scroll back to top"
            whileHover={{ y: -4, backgroundColor: 'rgba(255,255,255,0.12)' }}
            transition={{ duration: 0.15 }}
          >
            ↑ Back to top
          </motion.a>
        </motion.div>
      </div>
    </footer>
  );
}
