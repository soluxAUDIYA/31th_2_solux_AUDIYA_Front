// 담당: A
// 입력칸 오른쪽 안에 들어가는 작은 버튼 (전송 · 확인)
import type { ButtonHTMLAttributes } from 'react';
import styles from './PillButton.module.css';

export interface PillButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  error?: boolean;
}

export function PillButton({ error, className, type = 'button', ...rest }: PillButtonProps) {
  return (
    <button
      type={type}
      className={[styles.pill, error && styles.error, className].filter(Boolean).join(' ')}
      {...rest}
    />
  );
}
