import styles from './ManjakFrieze.module.css';

export function ManjakFrieze({ thin = false }: { thin?: boolean }) {
  return <div aria-hidden="true" className={`${styles.frieze} ${thin ? styles.thin : ''}`} />;
}
