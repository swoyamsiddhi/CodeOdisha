import { motion } from 'framer-motion';
import s from './WhatsNext.module.css';
import { slideLeft, slideRight, staggerContainer, VIEWPORT, EASE_OUT_BACK } from '../../animations';

const PLANS = [
  'Hackathons across colleges in Odisha',
  'Hands-on workshops for developers',
  'More community-driven events and initiatives',
];

const listItemVariant = {
  hidden: { opacity: 0, x: -16 },
  show:   { opacity: 1, x: 0, transition: { duration: 0.35 } },
};

export default function WhatsNext() {
  return (
    <section className="section section--black" id="whats-next">
      <div className="container">
        <div className={s.layout}>

          {/* Left Text */}
          <motion.div
            className={s.left}
            variants={slideLeft}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
          >
            <div className="section-label section-label--white">What's Next</div>
            <h2 className="section-heading section-heading--white">
              What's<br />
              Coming<br />
              <span className="heading-accent">Next.</span>
            </h2>
            <p className={s.body}>
              As CodeOdisha grows, the community will expand to include hackathons,
              workshops, and more hands-on developer events across colleges in Odisha.
              This is just the beginning.
            </p>
          </motion.div>

          {/* Right Card */}
          <motion.div
            variants={slideRight}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
          >
            <motion.div
              className={s.card}
              whileHover={{ x: -4, y: -4, boxShadow: '16px 16px 0px 0px #000' }}
              transition={{ duration: 0.2 }}
            >
              <div className={s.decorators} aria-hidden="true">
                <motion.div
                  className={s.badge}
                  initial={{ rotate: 0, scale: 0 }}
                  whileInView={{ rotate: 6, scale: 1 }}
                  viewport={VIEWPORT}
                  transition={{ duration: 0.5, ease: EASE_OUT_BACK, delay: 0.3 }}
                  whileHover={{ rotate: -4, scale: 1.1 }}
                  style={{ pointerEvents: 'auto', cursor: 'pointer' }}
                >
                  Coming Soon ✦
                </motion.div>
              </div>

              <h3 className={s.cardTitle}>
                <motion.span
                  className={s.cardTitleIcon}
                  animate={{ rotate: [0, -10, 10, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 2, repeatDelay: 3 }}
                  aria-hidden="true"
                >
                  🚀
                </motion.span>
                Future Plans
              </h3>
              
              <motion.ul
                className={s.list}
                variants={staggerContainer(0.12, 0.2)}
                initial="hidden"
                whileInView="show"
                viewport={VIEWPORT}
              >
                {PLANS.map(plan => (
                  <motion.li key={plan} className={s.listItem} variants={listItemVariant}>
                    {plan}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
