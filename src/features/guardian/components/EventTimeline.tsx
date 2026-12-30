// 담당: A | 피그마: 19-A 알림 타임라인
import styles from './EventTimeline.module.css';

export interface EventTimelineProps {
  events: { time: string; text: string }[];
}

export function EventTimeline({ events }: EventTimelineProps) {
  return (
    <section className={styles.timeline} aria-labelledby="timeline-title">
      <h2 id="timeline-title" className={styles.title}>
        알림 타임라인
      </h2>
      <ol className={styles.list}>
        {events.map((e) => (
          <li key={`${e.time}-${e.text}`}>
            <time className={styles.time}>{e.time}</time>
            {e.text}
          </li>
        ))}
      </ol>
    </section>
  );
}
