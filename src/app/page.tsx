import { Trivia } from '@/components/Trivia';
import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.content}>
        <Trivia />
      </div>
    </main>
  );
}
