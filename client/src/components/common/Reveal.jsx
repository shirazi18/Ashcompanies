import useInView from '../../hooks/useInView';
import styles from './Reveal.module.css';

function Reveal({ children, className = '' }) {
  const [ref, isInView] = useInView();

  return (
    <div ref={ref} className={`${styles.reveal} ${isInView ? styles.revealVisible : ''} ${className}`}>
      {children}
    </div>
  );
}

export default Reveal;
