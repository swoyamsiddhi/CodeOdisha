import { motion } from 'framer-motion';
import s from './Hero.module.css';
import {
  EASE_OUT_EXPO,
  EASE_OUT_BACK,
  staggerContainer,
  floaterContainer,
  floaterItem,
} from '../../animations';

/* Hero headline words stagger in one by one */
const headlineContainer = staggerContainer(0.08, 0.1);

const wordVariant = {
  hidden: { opacity: 0, y: 60, skewY: 4 },
  show:   {
    opacity: 1, y: 0, skewY: 0,
    transition: { duration: 0.7, ease: EASE_OUT_EXPO },
  },
};

const subVariant = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT_EXPO, delay: 0.55 } },
};

const taglineVariant = {
  hidden: { opacity: 0, x: -20 },
  show:   { opacity: 1, x: 0,  transition: { duration: 0.55, ease: EASE_OUT_EXPO, delay: 0.65 } },
};

const ctasVariant = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0,  transition: { duration: 0.55, ease: EASE_OUT_BACK, delay: 0.75 } },
};

const collegesVariant = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.06, delayChildren: 0.95 } },
};

const collegePill = {
  hidden: { opacity: 0, scale: 0.7 },
  show:   { opacity: 1, scale: 1, transition: { duration: 0.35, ease: EASE_OUT_BACK } },
};

/**
 * Each floater has its own hover personality
 */
const FLOATERS = [
  {
    // Sticker card — KIIT (red)
    mod: s.f1,
    hover: { y: -12, rotate: -6, scale: 1.1, boxShadow: '10px 10px 0px 0px #000', zIndex: 20 },
    tap:   { scale: 0.96, y: -4, boxShadow: '4px 4px 0px 0px #000' },
    spring: { type: 'spring', stiffness: 380, damping: 18 },
    content: (
      <div className={`${s.stickerCard} ${s.stickerCardRed}`}>
        <div className={s.stickerLabel}>KIIT</div>
        <div className={s.stickerSub}>Campus Ambassador 🔥</div>
      </div>
    ),
  },
  {
    // Burst star — spin up on hover
    mod: s.f2,
    hover: { scale: 1.25, rotate: 180, zIndex: 20 },
    tap:   { scale: 0.9, rotate: 90 },
    spring: { type: 'spring', stiffness: 260, damping: 14 },
    content: <div className={s.burst}>BUILD<br />NOW</div>,
  },
  {
    // Sticker card — NIT RKL (violet)
    mod: s.f3,
    hover: { y: -14, rotate: 5, scale: 1.08, boxShadow: '10px 10px 0px 0px #000', zIndex: 20 },
    tap:   { scale: 0.95, y: -4, boxShadow: '3px 3px 0px 0px #000' },
    spring: { type: 'spring', stiffness: 350, damping: 20 },
    content: (
      <div className={`${s.stickerCard} ${s.stickerCardViolet}`}>
        <div className={s.stickerLabel}>NIT RKL</div>
        <div className={s.stickerSub}>Blog ✦</div>
      </div>
    ),
  },
  {
    // Geo circle — squish bounce
    mod: s.f4,
    hover: { scale: 1.3, scaleX: 0.88, scaleY: 1.12, rotate: 15, zIndex: 20 },
    tap:   { scale: 0.85, scaleX: 1.1, scaleY: 0.9 },
    spring: { type: 'spring', stiffness: 500, damping: 16 },
    content: <div className={s.geoCircle}>⚡</div>,
  },
  {
    // Sticker card — VSSUT (yellow)
    mod: s.f5,
    hover: { y: -10, rotate: -4, scale: 1.09, boxShadow: '10px 10px 0px 0px #000', zIndex: 20 },
    tap:   { scale: 0.95, y: -2, boxShadow: '3px 3px 0px 0px #000' },
    spring: { type: 'spring', stiffness: 360, damping: 18 },
    content: (
      <div className={`${s.stickerCard} ${s.stickerCardYellow}`}>
        <div className={s.stickerLabel}>VSSUT</div>
        <div className={s.stickerSub}>Developer 🚀</div>
      </div>
    ),
  },
  {
    // Geo square — rotate 45° on hover
    mod: s.f6,
    hover: { rotate: 45, scale: 1.2, backgroundColor: '#FF6B6B', zIndex: 20 },
    tap:   { rotate: 90, scale: 0.9 },
    spring: { type: 'spring', stiffness: 300, damping: 18 },
    content: <div className={s.geoSquare} />,
  },
  {
    // Pill — stretch wide + float up
    mod: s.f7,
    hover: { scaleX: 1.15, y: -8, boxShadow: '6px 6px 0px 0px #000', zIndex: 20 },
    tap:   { scaleX: 0.95, y: -2 },
    spring: { type: 'spring', stiffness: 420, damping: 20 },
    content: <div className={s.pill}>Open Source ✦</div>,
  },
  {
    // Arrow — shoot right then snap back
    mod: s.f8,
    hover: { x: 10, scale: 1.2, rotate: -10, boxShadow: '6px 6px 0px 0px #000', zIndex: 20 },
    tap:   { x: 4, scale: 1.05 },
    spring: { type: 'spring', stiffness: 500, damping: 22 },
    content: <div className={s.arrowShape}>→</div>,
  },
];

export default function Hero() {
  return (
    <section className={s.hero} id="hero" aria-label="Hero">
      <motion.div
        className={s.gridBg}
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      />

      {/* ── Floating stickers ── */}
      <motion.div
        aria-hidden="true"
        variants={floaterContainer}
        initial="hidden"
        animate="show"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1 }}
      >
        {FLOATERS.map(({ mod, content, hover, tap, spring }, i) => (
          <motion.div
            key={i}
            className={`${s.floater} ${mod}`}
            variants={floaterItem}
            style={{ pointerEvents: 'auto', cursor: 'pointer' }}
            whileHover={hover}
            whileTap={tap}
            transition={spring}
          >
            {content}
          </motion.div>
        ))}
      </motion.div>

      {/* ── Main content ── */}
      <div className={s.content}>
        {/* Eyebrow */}
        <motion.div
          className={s.eyebrow}
          initial={{ opacity: 0, y: -16, rotate: -1 }}
          animate={{ opacity: 1, y: 0,   rotate: -1 }}
          transition={{ duration: 0.5, ease: EASE_OUT_BACK, delay: 0.05 }}
        >
          <span className={s.eyebrowBadge}>Est. 2025 ✦ Odisha, India</span>
        </motion.div>

        {/* Headline — each word staggers in */}
        <motion.h1
          className={s.headline}
          variants={headlineContainer}
          initial="hidden"
          animate="show"
        >
          <motion.span className={s.line} variants={wordVariant}>CODE</motion.span>
          <motion.span className={s.lineOutlined} variants={wordVariant}>ODISHA</motion.span>
        </motion.h1>

        {/* Sub */}
        <motion.p className={s.sub} variants={subVariant} initial="hidden" animate="show">
          A Community of Developers, Built Across Odisha
        </motion.p>

        {/* Tagline */}
        <motion.p className={s.tagline} variants={taglineVariant} initial="hidden" animate="show">
          Building Odisha&apos;s developer ecosystem, from the ground up.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className={s.ctas}
          variants={ctasVariant}
          initial="hidden"
          animate="show"
        >
          <motion.a
            href="#get-involved"
            className="btn btn-primary btn-lg"
            whileHover={{ y: -3, boxShadow: '8px 8px 0px 0px #000' }}
            whileTap={{ x: 4, y: 4, boxShadow: '0px 0px 0px 0px #000' }}
            transition={{ duration: 0.08 }}
          >
            Join the Community
          </motion.a>
          <motion.a
            href="#get-involved"
            className="btn btn-secondary btn-lg"
            whileHover={{ y: -3, boxShadow: '8px 8px 0px 0px #000' }}
            whileTap={{ x: 4, y: 4, boxShadow: '0px 0px 0px 0px #000' }}
            transition={{ duration: 0.08 }}
          >
            Become a Campus Ambassador
          </motion.a>
        </motion.div>

        {/* College pills */}
        <motion.div
          className={s.colleges}
          variants={collegesVariant}
          initial="hidden"
          animate="show"
          aria-label="Partner colleges"
        >
          {['KIIT', 'SOA', 'VSSUT', 'NIT RKL', 'IIIT BBS'].map((college, i, arr) => (
            <motion.span
              key={college}
              variants={collegePill}
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            >
              <span className={s.collegeTag}>{college}</span>
              {i < arr.length - 1 && (
                <span className={s.collegeSep} aria-hidden="true">✦</span>
              )}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
