import { motion } from 'framer-motion';
import s from './WhatWeDo.module.css';
import { fadeUp, scaleIn, staggerContainer, VIEWPORT } from '../../animations';

const PILLARS = [
  {
    id: '01',
    title: 'Blogs',
    body: "Members can write and publish blogs, sharing what they're learning, building, and discovering as developers.",
    tags: ['Writing', 'Knowledge Sharing', 'Publishing'],
    iconBg: '',
    cardMod: s['card--1'],
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 22h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v18z" />
        <path d="M14 2v20" />
        <path d="M14 12h6" />
        <path d="M14 16h6" />
        <path d="M14 8h6" />
      </svg>
    ),
  },
  {
    id: '02',
    title: 'Projects',
    body: 'Members work on real development projects, with the goal of building solutions that can eventually be pitched to government bodies and companies.',
    tags: ['Real World', 'Open Source', 'Team-Based'],
    iconBg: s['iconBox--yellow'],
    cardMod: s['card--3'], // Use card 3 styling from before (yellowish)
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="6,12 18,3 30,12" />
        <line x1="18" y1="3" x2="18" y2="26" />
        <line x1="3" y1="26" x2="33" y2="26" />
        <rect x="22" y="18" width="10" height="14" />
      </svg>
    ),
  },
  {
    id: '03',
    title: 'Community',
    body: 'A shared network of developers across colleges, connected through Discord/WhatsApp and social media.',
    tags: ['Discord', 'Network', 'Connect'],
    iconBg: s['iconBox--violet'],
    cardMod: s['card--4'], // Use card 4 styling
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="5" />
        <circle cx="26" cy="16" r="4" />
        <path d="M2 32c0-6 4.5-9 10-9s10 3 10 9" />
        <path d="M24 22c3 0 8 1.5 8 7" />
      </svg>
    ),
  },
];

export default function WhatWeDo() {
  return (
    <section className="section section--black" id="what-we-do">
      <div className="container">

        {/* Header */}
        <motion.div
          className={s.header}
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
        >
          <div className="section-label section-label--white">What We Do</div>
          <h2 className="section-heading section-heading--white">
            Three Pillars.<br />
            <span className="heading-accent-yellow">One Community.</span>
          </h2>
        </motion.div>

        {/* Cards — stagger in */}
        <motion.div
          className={s.grid}
          variants={staggerContainer(0.12, 0.15)}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
        >
          {PILLARS.map(({ id, title, body, tags, iconBg, cardMod, icon }) => (
            <motion.div
              key={id}
              className={`${s.card} ${cardMod}`}
              variants={scaleIn}
              whileHover={{ x: -4, y: -4, boxShadow: '12px 12px 0px 0px #000' }}
              transition={{ duration: 0.18 }}
            >
              <motion.div
                className={`${s.iconBox} ${iconBg}`}
                whileHover={{ rotate: -12, scale: 1.12, boxShadow: '4px 4px 0px 0px #000' }}
                transition={{ duration: 0.2 }}
              >
                {icon}
              </motion.div>
              <div className={s.number}>{id}</div>
              <h3 className={s.title}>{title}</h3>
              <p className={s.body}>{body}</p>
              <div className={s.tags}>
                {tags.map(tag => <span key={tag} className={s.tag}>{tag}</span>)}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
