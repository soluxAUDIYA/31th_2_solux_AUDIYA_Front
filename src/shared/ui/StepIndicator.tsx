// 담당: A | 피그마: 02~06 상단 진행 표시
// 가운데가 현재 단계(노란 링). 왼쪽은 지난 단계, 오른쪽은 다음 단계.
//   02 · 06-1: <StepIndicator next />            → 가운데 + 오른쪽 노란 선
//   03:         <StepIndicator prev next="muted" /> → 왼쪽 노란 선 + 오른쪽 어두운 선
import { ASSETS } from '@/shared/assets';
import styles from './StepIndicator.module.css';

export interface StepIndicatorProps {
  prev?: boolean;
  next?: boolean | 'muted';
}

export function StepIndicator({ prev = false, next = false }: StepIndicatorProps) {
  return (
    <div className={styles.track} aria-hidden>
      {prev && (
        <>
          <span className={`${styles.line} ${styles.left}`} />
          <span className={`${styles.dot} ${styles.dotLeft} ${styles.dotDone}`} />
        </>
      )}
      {next && (
        <>
          <span className={`${styles.line} ${styles.right} ${next === 'muted' ? styles.muted : ''}`} />
          <span
            className={`${styles.dot} ${styles.dotRight} ${next === 'muted' ? styles.dotMuted : styles.dotDone}`}
          />
        </>
      )}
      <img className={styles.active} src={ASSETS.stepActive} alt="" width={23} height={23} />
    </div>
  );
}
