// 담당: A | 피그마: 19-A 하단 버튼 2개
// 휴대폰에서 누르면 바로 전화 앱이 열립니다 (tel: 링크).
import { normalizePhone } from '@/shared/lib/validators';
import styles from './GuardianCallActions.module.css';

export interface GuardianCallActionsProps {
  userName: string;
  userPhone: string;
}

export function GuardianCallActions({ userName, userPhone }: GuardianCallActionsProps) {
  return (
    <div className={styles.actions}>
      <a className={`${styles.button} ${styles.primary}`} href={`tel:${normalizePhone(userPhone)}`}>
        {userName}에게 전화하기
      </a>
      <a className={`${styles.button} ${styles.secondary}`} href="tel:112">
        112 연락하기 · 직접 전화
      </a>
    </div>
  );
}
