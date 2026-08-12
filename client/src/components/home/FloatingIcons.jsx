import styles from './FloatingIcons.module.css';

const icons = {
  idea: 'M12 2a7 7 0 0 0-4 12.74V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.26A7 7 0 0 0 12 2zm1.5 8.5V12h-1v1.5h-1V12h-1a.5.5 0 0 1 0-1h1V9.5h1V11h1a.5.5 0 0 1 0 1zM9 20a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-.5H9z',
  growth: 'M2.5 18.5 9 12l4 4 8-8.5M21 7.5h-4.5V12',
  cards: 'M3 8.5A1.5 1.5 0 0 1 4.5 7h15A1.5 1.5 0 0 1 21 8.5V9H3zM3 11h18v5.5A1.5 1.5 0 0 1 19.5 18h-15A1.5 1.5 0 0 1 3 16.5zm3 3.25h4v1.5H6z',
  briefcase: 'M9 4.5A1.5 1.5 0 0 1 10.5 3h3A1.5 1.5 0 0 1 15 4.5V6H9zM4.5 8A1.5 1.5 0 0 1 6 6.5h12A1.5 1.5 0 0 1 19.5 8v9A1.5 1.5 0 0 1 18 18.5H6A1.5 1.5 0 0 1 4.5 17zM4.5 12h15',
};

const floatIcons = [
  { key: 'idea', position: styles.posTopLeft },
  { key: 'growth', position: styles.posTopRight },
  { key: 'cards', position: styles.posBottomLeft },
  { key: 'briefcase', position: styles.posBottomRight },
];

function FloatingIcons() {
  return (
    <div className={styles.wrap} aria-hidden="true">
      {floatIcons.map((item, index) => (
        <span key={item.key} className={`${styles.bubble} ${item.position}`} style={{ animationDelay: `${index * 0.7}s` }}>
          <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d={icons[item.key]} />
          </svg>
        </span>
      ))}
    </div>
  );
}

export default FloatingIcons;