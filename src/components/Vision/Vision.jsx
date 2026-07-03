import { motion } from 'framer-motion';
import s from './Vision.module.css';
import { slideLeft, slideRight, VIEWPORT, EASE_OUT_BACK } from '../../animations';

export default function Vision() {
  return (
    <section className="section section--cream" id="vision">
      <div className="container">
        <div className={s.layout}>

          {/* Left */}
          <motion.div
            className={s.left}
            variants={slideLeft}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
          >
            <div className="section-label">Projects Vision</div>
            <h2 className="section-heading">
              Building<br />
              With<br />
              <span className="heading-accent">Purpose.</span>
            </h2>
            <div className={s.decorators} aria-hidden="true">
              <motion.div
                className={s.shape1}
                initial={{ rotate: 0, scale: 0 }}
                whileInView={{ rotate: -4, scale: 1 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.5, ease: EASE_OUT_BACK, delay: 0.3 }}
                whileHover={{ rotate: 4, scale: 1.1 }}
              />
              <motion.div
                className={s.shape2}
                initial={{ rotate: 0, scale: 0 }}
                whileInView={{ rotate: 6, scale: 1 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.5, ease: EASE_OUT_BACK, delay: 0.45 }}
                whileHover={{ rotate: -6, scale: 1.15 }}
              />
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
              whileHover={{ x: -4, y: -4, boxShadow: '16px 16px 0px 0px #000' }}
              transition={{ duration: 0.2 }}
            >
              <p className={s.body}>
                CodeOdisha members work on development projects aimed at solving real problems. The goal is for the strongest projects to be pitched to government bodies and companies, giving student developers a path from building to real-world impact and recognition.
              </p>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
