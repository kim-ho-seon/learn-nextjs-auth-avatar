import Card from '@/components/Card';
import styles from './layout.module.css';

export default function AuthLayout({ children }) {
  return (
    <div className={styles.container}>
      <Card className={styles.card}>{children}</Card>
    </div>
  );
}
