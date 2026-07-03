import { motion } from 'framer-motion';
import s from './GetInvolved.module.css';
import { slideLeft, slideRight, VIEWPORT, EASE_OUT_BACK } from '../../animations';

export default function GetInvolved() {
  return (
    <section className="section section--accent" id="get-involved">
      <div className="container">
        <div className={s.layout}>

          {/* Left */}
          <motion.div
            variants={slideLeft}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
          >
            <div className="section-label section-label--white">Get Involved</div>
            <h2 className="section-heading section-heading--white">
              This is the<br />
              Starting<br />
              Point.
            </h2>
            <div className={s.leftDeco} aria-hidden="true">
              <motion.div
                className={s.deco1}
                animate={{ rotate: [-3, 3, -3] }}
                transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                whileHover={{ scale: 1.15, rotate: 0 }}
              >
                🚀
              </motion.div>
              <motion.div
                className={s.deco2}
                initial={{ scale: 0, rotate: 5 }}
                whileInView={{ scale: 1, rotate: 5 }}
                viewport={VIEWPORT}
                transition={{ delay: 0.3, duration: 0.45, ease: EASE_OUT_BACK }}
              />
              <motion.div
                className={s.deco3}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={VIEWPORT}
                transition={{ delay: 0.5, duration: 0.4 }}
              >
                Odisha&apos;s Developer Community
              </motion.div>
            </div>
          </motion.div>

          {/* Right card */}
          <motion.div
            variants={slideRight}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
          >
            <motion.div
              className={s.card}
              whileHover={{ boxShadow: '12px 12px 0px 0px rgba(255,255,255,0.5)' }}
              transition={{ duration: 0.2 }}
            >
              <motion.p
                className={s.body}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={VIEWPORT}
                transition={{ delay: 0.25, duration: 0.5 }}
              >
                CodeOdisha is currently seeking{' '}
                <strong>Campus Ambassadors</strong> and{' '}
                <strong>early members</strong> across colleges in Odisha. If
                you&apos;re a developer who wants to build, write, and be part of
                Odisha&apos;s developer community — this is the starting point.
              </motion.p>

              <div className={s.buttons}>
                <motion.a
                  href="#"
                  className="btn btn-black btn-lg"
                  aria-label="Apply as a Campus Ambassador for CodeOdisha"
                  whileHover={{ y: -4, boxShadow: '8px 8px 0px 0px #fff' }}
                  whileTap={{ x: 4, y: 4, boxShadow: '0px 0px 0px 0px #fff' }}
                  transition={{ duration: 0.08 }}
                >
                  Apply as Campus Ambassador
                </motion.a>
                <motion.a
                  href="#"
                  className="btn btn-outline btn-lg"
                  aria-label="Join CodeOdisha as a member"
                  whileHover={{ y: -4, boxShadow: '8px 8px 0px 0px #000' }}
                  whileTap={{ x: 4, y: 4, boxShadow: '0px 0px 0px 0px #000' }}
                  transition={{ duration: 0.08 }}
                >
                  Join as a Member
                </motion.a>
              </div>

              <motion.div
                className={s.note}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ delay: 0.55, duration: 0.4 }}
              >
                <span className={s.noteStar} aria-hidden="true">★</span>
                Open to developers from any Odisha college.
              </motion.div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
