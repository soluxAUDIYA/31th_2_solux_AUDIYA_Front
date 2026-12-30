// 담당: A
// 회원가입·로그인 화면 공통 틀: 상단 진행 표시 → 내용 → 하단 고정 버튼
import type { FormEvent, ReactNode } from 'react';
import { StepIndicator, type StepIndicatorProps } from '@/shared/ui';
import styles from './AuthScreen.module.css';

export interface AuthScreenProps {
  step?: StepIndicatorProps;
  children: ReactNode;
  /** 하단 버튼 영역 */
  footer: ReactNode;
  /** 넘기면 화면 전체를 form으로 감싸고, footer 안 submit 버튼으로 제출 */
  onSubmit?: () => void;
}

export function AuthScreen({ step, children, footer, onSubmit }: AuthScreenProps) {
  const body = (
    <>
      {step && <StepIndicator {...step} />}
      <div className={styles.content}>{children}</div>
      <div className={styles.footer}>{footer}</div>
    </>
  );

  if (onSubmit) {
    return (
      <form
        className={styles.screen}
        noValidate
        onSubmit={(e: FormEvent) => {
          e.preventDefault();
          onSubmit();
        }}
      >
        {body}
      </form>
    );
  }
  return <div className={styles.screen}>{body}</div>;
}
