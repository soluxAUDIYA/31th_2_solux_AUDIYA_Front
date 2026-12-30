// 담당: A
// variant
//  - primary: 노란 버튼 (02·03·06-1 하단 버튼)
//  - light:   흰 버튼 (01 로그인)
//  - dark:    남색 + 회색 테두리 (01 회원가입)
import type { ButtonHTMLAttributes } from 'react';
import styles from './Button.module.css';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'light' | 'dark';
}

export function Button({ variant = 'primary', className, type = 'button', ...rest }: ButtonProps) {
  return (
    <button
      type={type}
      className={[styles.button, styles[variant], className].filter(Boolean).join(' ')}
      {...rest}
    />
  );
}
