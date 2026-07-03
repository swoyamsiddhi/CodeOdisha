import { motion } from 'framer-motion';
import s from './Roadmap.module.css';
import { fadeUp, staggerContainer, VIEWPORT, EASE_OUT_BACK } from '../../animations';

const PHASES = [
  {
    num: '01',
    badge: 'Phase 01',
    badgeMod: '',
    cardMod: s['card--1'],
    icon: '🔥',
    title: 'Brand Launch',
    body: "Brand launch, founding Campus Leads recruited across Odisha's top colleges.",
    status: 'NOW',
    statusMod: s['status--active'],
  },
  {
    num: '02',
    badge: 'Phase 02',
    badgeMod: s['phaseBadge--yellow'],
    cardMod: s['card--2'],
    icon: '📚',
    title: 'First Events',
    body: 'First campus-level events and workshops hosted by local Campus Leads.',
    status: 'NEXT',
    statusMod: '',
  },
  {
    num: '03',
    badge: 'Phase 03',
    badgeMod: s['phaseBadge--accent'],
    cardMod: s['card--3'],
    icon: '⚡',
    title: 'Flagship Hackathon',
    body: "First flagship inter-college hackathon — bringing all of Odisha's campus chapters together.",
    status: 'SOON',
    statusMod: '',
  },
  {
    num: '04',
    badge: 'Phase 04',
    badgeMod: s['phaseBadge--violet'],
    cardMod: s['card--4'],
    icon: '🌍',
    title: 'Expansion',
    body: 'Expansion + deeper industry and institutional partnerships with Startup Odisha, OCAC, and beyond.',
    status: 'FUTURE',
    statusMod: '',
  },
];

/* Each card flies up from below */
const phaseCard = {
  hidden: { opacity: 0, y: 56, scale: 0.94 },
  show:   {
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.55, ease: EASE_OUT_BACK },
  },
};

export default function Roadmap() {
  return (
    <section className="section section--muted" id="roadmap">
      <div className="container">

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
        >
          <div className="section-label">Roadmap</div>
          <h2 className="section-heading">
            The Plan.<br />
            <span className="heading-accent">Phase by Phase.</span>
          </h2>
        </motion.div>

        <motion.div
          className={s.grid}
          variants={staggerContainer(0.12, 0.15)}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
        >
          {PHASES.map(({ num, badge, badgeMod, cardMod, icon, title, body, status, statusMod }) => (
            <motion.div
              key={num}
              className={`${s.card} ${cardMod}`}
              data-phase={num}
              variants={phaseCard}
              whileHover={{ x: -4, y: -4, boxShadow: '12px 12px 0px 0px #000' }}
              transition={{ duration: 0.18 }}
            >
              <span className={`${s.phaseBadge} ${badgeMod}`}>{badge}</span>

              <motion.div
                className={s.phaseIcon}
                aria-hidden="true"
                animate={{ rotate: [0, -5, 5, -5, 0] }}
                transition={{ repeat: Infinity, repeatDelay: 3, duration: 0.5 }}
              >
                {icon}
              </motion.div>

              <h3 className={s.phaseTitle}>{title}</h3>
              <p className={s.phaseBody}>{body}</p>

              <motion.span
                className={`${s.status} ${statusMod}`}
                initial={{ opacity: 0, scale: 0.7 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={VIEWPORT}
                transition={{ delay: 0.4, duration: 0.35, ease: EASE_OUT_BACK }}
              >
                {status}
              </motion.span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
