// 담당: A | 피그마: 03 · 04-1 · 06-2
// 인증번호 6자리 입력 + 확인 버튼 + 재전송 + 남은 시간
// 타이머는 shared/lib/useOtpTimer 로 만들고 label만 넘겨주세요.
//
// 사용 예)
//   const timer = useOtpTimer();
//   <OtpField value={code} onChange={setCode} onConfirm={verify}
//             onResend={resend} timerLabel={timer.label} expired={timer.expired} error={err} />
import { TextField } from './TextField';
import { PillButton } from './PillButton';
import styles from './OtpField.module.css';

export interface OtpFieldProps {
  value: string;
  onChange: (value: string) => void;
  onConfirm: () => void;
  onResend?: () => void;
  label?: string;
  /** 예: "2:31" */
  timerLabel?: string;
  expired?: boolean;
  verified?: boolean;
  error?: string;
  disabled?: boolean;
  length?: number;
}

export function OtpField({
  value,
  onChange,
  onConfirm,
  onResend,
  label = '인증번호 6자리',
  timerLabel,
  expired = false,
  verified = false,
  error,
  disabled = false,
  length = 6,
}: OtpFieldProps) {
  const canConfirm = value.length === length && !expired && !verified && !disabled;

  return (
    <TextField
      label={label}
      inputMode="numeric"
      autoComplete="one-time-code"
      maxLength={length}
      value={value}
      disabled={disabled || verified}
      onChange={(e) => onChange(e.target.value.replace(/\D/g, '').slice(0, length))}
      onKeyDown={(e) => {
        if (e.key === 'Enter' && canConfirm) onConfirm();
      }}
      error={error ?? (expired && !verified ? '인증 시간이 만료되었습니다. 재전송해 주세요.' : undefined)}
      labelAction={
        onResend && (
          <button type="button" className={styles.resend} onClick={onResend} disabled={disabled}>
            재전송
          </button>
        )
      }
      suffix={
        <>
          {timerLabel && !verified && (
            <span className={[styles.timer, expired && styles.timerExpired].filter(Boolean).join(' ')}>
              {timerLabel}
            </span>
          )}
          <PillButton error={!!error} onClick={onConfirm} disabled={!canConfirm}>
            {verified ? '완료' : '확인'}
          </PillButton>
        </>
      }
    />
  );
}
