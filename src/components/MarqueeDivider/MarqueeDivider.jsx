import s from './MarqueeDivider.module.css';

const ITEMS = [
  'Workshops', 'Hackathons', 'Open Source', 'Campus Leads',
  'Odisha Tech', 'Student Community', 'Code Odisha', 'Build Together',
  'Workshops', 'Hackathons', 'Open Source', 'Campus Leads',
  'Odisha Tech', 'Student Community', 'Code Odisha', 'Build Together',
];

export default function MarqueeDivider() {
  return (
    <div className={s.strip} aria-hidden="true">
      <div className={s.track}>
        {ITEMS.map((item, i) => (
          <span key={i} className={s.item}>{item} ✦</span>
        ))}
      </div>
    </div>
  );
}
