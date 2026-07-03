import { motion } from 'framer-motion';
import s from './HowItWorks.module.css';
import { fadeUp, scaleIn, staggerContainer, VIEWPORT, EASE_OUT_BACK } from '../../animations';

const TIERS = [
  {
    num: '01',
    badge: 'Tier 01',
    badgeMod: '',
    cardMod: s['card--1'],
    icon: '⚡',
    title: 'Core Team',
    body: 'Sets vision, direction, and manages the community.',
    items: ['Community Management', 'Vision & Strategy', 'Partnerships'],
  },
  {
    num: '02',
    badge: 'Tier 02',
    badgeMod: s['badge--accent'],
    cardMod: s['card--2'],
    icon: '🎯',
    title: 'Campus Ambassadors',
    body: "Student representatives per college who grow the community and represent CodeOdisha on their campus.",
    items: ['Community Growth', 'Campus Representation', 'Local Initiatives'],
  },
  {
    num: '03',
    badge: 'Tier 03',
    badgeMod: s['badge--violet'],
    cardMod: s['card--3'],
    icon: '🚀',
    title: 'Members',
    body: "Developers who join the community, write blogs, and work on projects.",
    items: ['Write Blogs', 'Build Projects', 'Share Knowledge'],
  },
];

/* Cards drop in from top with cascade */
const cardDrop = {
  hidden: { opacity: 0, y: -40, scale: 0.95 },
  show:   {
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.6, ease: EASE_OUT_BACK },
  },
};

const listItem = {
  hidden: { opacity: 0, x: -16 },
  show:   { opacity: 1, x: 0, transition: { duration: 0.35 } },
};

export default function HowItWorks() {
  return (
    <section className="section section--yellow" id="how-it-works">
      <div className="container">

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
        >
          <div className="section-label">How CodeOdisha Works</div>
          <h2 className="section-heading">
            Three Tiers.<br />
            <span className="heading-accent">One Mission.</span>
          </h2>
        </motion.div>

        <motion.div
          className={s.tiers}
          variants={staggerContainer(0.15, 0.2)}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
        >
          {TIERS.map(({ num, badge, badgeMod, cardMod, icon, title, body, items }, i) => (
            <>
              <motion.div
                key={num}
                className={`${s.card} ${cardMod}`}
                variants={cardDrop}
                whileHover={{ x: -4, y: -4, boxShadow: '12px 12px 0px 0px #000' }}
                transition={{ duration: 0.18 }}
              >
                <div className={s.bigNum} aria-hidden="true">{num}</div>
                <span className={`${s.badge} ${badgeMod}`}>{badge}</span>
                <motion.div
                  className={s.icon}
                  aria-hidden="true"
                  animate={{ y: [0, -6, 0] }}
                  transition={{ repeat: Infinity, duration: 2.5 + i * 0.4, ease: 'easeInOut' }}
                >
                  {icon}
                </motion.div>
                <h3 className={s.title}>{title}</h3>
                <p className={s.body}>{body}</p>
                <motion.ul
                  className={s.list}
                  role="list"
                  variants={staggerContainer(0.08, 0.1)}
                >
                  {items.map(item => (
                    <motion.li key={item} className={s.listItem} variants={listItem}>
                      {item}
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>

              {i < TIERS.length - 1 && (
                <motion.div
                  className={s.arrowDown}
                  aria-hidden="true"
                  initial={{ opacity: 0, scaleY: 0 }}
                  whileInView={{ opacity: 1, scaleY: 1 }}
                  viewport={VIEWPORT}
                  transition={{ delay: 0.3 + i * 0.15, duration: 0.4 }}
                >
                  ↓
                </motion.div>
              )}
            </>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
