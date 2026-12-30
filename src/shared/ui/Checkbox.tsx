// 담당: A | 피그마: 06-1 로그인 상태 유지
// 동그란 체크. 켜지면 노란 원 + 체크, 글자도 노란색.
import { useId, type ReactNode } from 'react';
import { ASSETS } from '@/shared/assets';
import styles from './Checkbox.module.css';

export interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  children: ReactNode;
}

export function Checkbox({ checked, onChange, children }: CheckboxProps) {
  const id = useId();
  return (
    <label htmlFor={id} className={[styles.root, checked && styles.on].filter(Boolean).join(' ')}>
      <input
        id={id}
        type="checkbox"
        className={styles.native}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span className={styles.icon}>
        <img src={checked ? ASSETS.checkOn : ASSETS.checkOff} alt="" width={13} height={13} />
        {checked && <img className={styles.mark} src={ASSETS.checkMark} alt="" width={8} height={6} />}
      </span>
      <span className={styles.text}>{children}</span>
    </label>
  );
}
