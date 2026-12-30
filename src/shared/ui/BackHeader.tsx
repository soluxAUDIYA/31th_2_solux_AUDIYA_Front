// 담당: A | 피그마: 04-1 보호자 인증, 18 보호자 알림
// 왼쪽 뒤로가기 화살표 + 제목 (제목 없이 화살표만 써도 됨)
import type { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { ASSETS } from '@/shared/assets';
import styles from './BackHeader.module.css';

export interface BackHeaderProps {
  title?: ReactNode;
  /** 없으면 브라우저 뒤로가기 */
  onBack?: () => void;
}

export function BackHeader({ title, onBack }: BackHeaderProps) {
  const navigate = useNavigate();
  return (
    <header className={styles.header}>
      <button
        type="button"
        className={styles.back}
        aria-label="뒤로 가기"
        onClick={() => (onBack ? onBack() : navigate(-1))}
      >
        <img src={ASSETS.iconBack} alt="" width={34} height={34} />
      </button>
      {title && <h1 className={styles.title}>{title}</h1>}
    </header>
  );
}
