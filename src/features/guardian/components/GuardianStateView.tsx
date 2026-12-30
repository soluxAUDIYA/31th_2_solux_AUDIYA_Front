// 담당: A
// 보호자 화면 공통: 불러오는 중 / 링크 오류
import styles from './GuardianStateView.module.css';

export function GuardianStateView({ message }: { message?: string }) {
  return (
    <main className={styles.view} aria-busy={!message}>
      <p>{message ?? '불러오는 중…'}</p>
      {message && <p className={styles.sub}>긴급 시 112에 직접 연락해 주세요.</p>}
    </main>
  );
}
