// 담당: A | 피그마: 19-A 빨간 테두리 카드
import styles from './DetectionCauseCard.module.css';

export interface DetectionCauseCardProps {
  causes: { title: string; detail: string }[];
}

export function DetectionCauseCard({ causes }: DetectionCauseCardProps) {
  return (
    <section className={styles.card} aria-label="감지 원인">
      {causes.map((c) => (
        <div key={c.title} className={styles.item}>
          <p className={styles.title}>{c.title}</p>
          <p className={styles.detail}>{c.detail}</p>
        </div>
      ))}
    </section>
  );
}
