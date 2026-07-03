import { motion } from 'framer-motion';
import s from './Mission.module.css';
import {
  fadeUp, slideLeft, slideRight, scaleIn,
  staggerContainer, VIEWPORT,
} from '../../animations';

const STATS = [
  { num: '10+', label: 'Target Colleges',    mod: '' },
  { num: '1',   label: 'Unified Community',  mod: s['statCard--accent'] },
  { num: '∞',   label: 'Opportunities',      mod: s['statCard--secondary'] },
  { num: '0→',  label: 'Built From Scratch', mod: '' },
];

export default function Mission() {
  return (
    <section className="section section--cream" id="mission">
      <div className="container">
        <div className={s.layout}>

          {/* Left — slide in from left */}
          <motion.div
            className={s.left}
            variants={slideLeft}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
          >
            <div className="section-label">Why CodeOdisha</div>
            <h2 className={`section-heading ${s.heading}`}>
              Odisha Has<br />
              the Talent.<br />
              <span className="heading-accent">Now It Needs</span><br />
              the Network.
            </h2>
          </motion.div>

          {/* Right card — slide in from right */}
          <motion.div
            className={s.right}
            variants={slideRight}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
          >
            <motion.div
              className={s.card}
              whileHover={{ x: -4, y: -4, boxShadow: '12px 12px 0px 0px #000' }}
              transition={{ duration: 0.2 }}
            >
              <p className={s.body}>
                Odisha is home to strong technical institutions —{' '}
                <strong>KIIT, SOA, VSSUT, NIT Rourkela, IIIT Bhubaneswar</strong>, and
                others — but there is no unifying community connecting developers across these campuses.
              </p>
              <p className={s.body}>
                CodeOdisha is a community of developers coming together to build, share knowledge, and create projects with real impact.
              </p>
              <div className={s.highlight}>
                <span className={s.highlightStar} aria-hidden="true">★</span>
                <span>
                  CodeOdisha exists to fill that gap — starting from zero,
                  built by developers, for developers.
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats — staggered scale-in */}
        <motion.div
          className={s.stats}
          variants={staggerContainer(0.1, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
        >
          {STATS.map(({ num, label, mod }) => (
            <motion.div
              key={label}
              className={`${s.statCard} ${mod}`}
              variants={scaleIn}
              whileHover={{ x: -3, y: -3, boxShadow: '8px 8px 0px 0px #000' }}
              transition={{ duration: 0.15 }}
            >
              <div className={s.statNumber}>{num}</div>
              <div className={s.statLabel}>{label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
