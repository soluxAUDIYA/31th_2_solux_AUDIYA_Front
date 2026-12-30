// 담당: A
// 눈 아이콘으로 보기/숨기기 (06-1, 03 비밀번호, 06-3)
import { forwardRef, useState } from 'react';
import { ASSETS } from '@/shared/assets';
import { TextField, type TextFieldProps } from './TextField';
import styles from './PasswordField.module.css';

export type PasswordFieldProps = Omit<TextFieldProps, 'type' | 'suffix'>;

export const PasswordField = forwardRef<HTMLInputElement, PasswordFieldProps>(function PasswordField(
  props,
  ref,
) {
  const [visible, setVisible] = useState(false);
  return (
    <TextField
      ref={ref}
      type={visible ? 'text' : 'password'}
      autoComplete="current-password"
      {...props}
      suffix={
        <button
          type="button"
          className={styles.eye}
          aria-label={visible ? '비밀번호 숨기기' : '비밀번호 보기'}
          aria-pressed={visible}
          onClick={() => setVisible((v) => !v)}
        >
          <img src={ASSETS.iconEye} alt="" width={20} height={20} />
        </button>
      }
    />
  );
});
