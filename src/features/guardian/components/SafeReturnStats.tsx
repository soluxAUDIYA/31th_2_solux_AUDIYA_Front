// 담당: A | 피그마: 19-B 통계 카드 3개
// (C의 ReturnStatsCard와 같은 데이터. 13 귀가 완료와 디자인이 달라 따로 만들었습니다.)
import type { GuardianSafeReturn } from '../types';
import styles from './SafeReturnStats.module.css';

export interface SafeReturnStatsProps {
  data: GuardianSafeReturn;
}

export function SafeReturnStats({ data }: SafeReturnStatsProps) {
  return (
    <div className={styles.stack}>
      <section className={`${styles.card} ${styles.numbers}`}>
        <div className={styles.stat}>
          <span className={styles.statLabel}>총 소요시간</span>
          <span className={styles.statValue}>
            {data.totalMinutes}
            <small>분</small>
          </span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statLabel}>안심 이동 거리</span>
          <span className={styles.statValue}>
            {data.distanceKm}
            <small>km</small>
          </span>
        </div>
      </section>

      <section className={styles.card}>
        <h2 className={styles.cardTitle}>통과한 안심 시설</h2>
        <p className={styles.facilities}>
          <span>CCTV {data.cctvCount}개</span>
          <span>안심편의점 {data.safeStoreCount}곳</span>
          <span>스마트가로등 {data.smartLightRatio}%</span>
        </p>
      </section>

      {data.message && (
        <section className={styles.card}>
          <h2 className={styles.cardTitle}>{data.userName}님이 보낸 귀가 완료 메시지</h2>
          <p className={styles.message}>"{data.message}"</p>
        </section>
      )}
    </div>
  );
}
