// 담당: A
// 라벨 + 입력칸 + (오른쪽 버튼·아이콘 자리) + 에러 문구
import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from 'react';
import styles from './TextField.module.css';

export interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  /** 라벨 줄 오른쪽 (예: 재전송) */
  labelAction?: ReactNode;
  /** 입력칸 안 오른쪽 (예: 전송 버튼, 눈 아이콘) */
  suffix?: ReactNode;
  /** 있으면 빨간 테두리 + 아래 에러 문구 */
  error?: string;
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { label, labelAction, suffix, error, id, className, ...rest },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <div className={[styles.field, className].filter(Boolean).join(' ')}>
      <div className={styles.labelRow}>
        <label htmlFor={inputId} className={styles.label}>
          {label}
        </label>
        {labelAction}
      </div>
      <div className={[styles.box, error && styles.boxError].filter(Boolean).join(' ')}>
        <input
          ref={ref}
          id={inputId}
          className={styles.input}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : undefined}
          {...rest}
        />
        {suffix && <div className={styles.suffix}>{suffix}</div>}
      </div>
      {error && (
        <p id={`${inputId}-error`} className={styles.error} role="alert">
          {error}
        </p>
      )}
    </div>
  );
});
