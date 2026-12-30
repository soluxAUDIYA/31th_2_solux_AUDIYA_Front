// 담당: A | 피그마: 06-2 재설정 인증 페이지
// 계정 전화번호로 SMS 인증 → "인증완료" → 06-3 비밀번호 변경 (재설정 토큰을 넘김)
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/app/routes';
import { ApiError } from '@/shared/lib/apiClient';
import { useOtpTimer } from '@/shared/lib/useOtpTimer';
import { MESSAGES, isValidPhone, normalizePhone } from '@/shared/lib/validators';
import { Button, OtpField, PageHeader, PillButton, TextField } from '@/shared/ui';
import { authApi } from '../api';
import { AuthScreen } from '../components';
import styles from './ResetVerifyPage.module.css';

export function ResetVerifyPage() {
  const navigate = useNavigate();
  const timer = useOtpTimer(180);
  const [phone, setPhone] = useState('');
  const [phoneError, setPhoneError] = useState<string>();
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [code, setCode] = useState('');
  const [codeError, setCodeError] = useState<string>();
  const [resetToken, setResetToken] = useState<string>();

  const send = async () => {
    if (!isValidPhone(phone)) {
      setPhoneError(MESSAGES.phone);
      return;
    }
    setPhoneError(undefined);
    setSending(true);
    try {
      await authApi.sendResetSms(normalizePhone(phone));
      setSent(true);
      setCode('');
      setCodeError(undefined);
      setResetToken(undefined);
      timer.start();
    } catch (e) {
      // 가입되지 않은 번호 등은 서버 메시지를 그대로 보여 줌
      setPhoneError(e instanceof ApiError && e.status === 404 ? e.message : MESSAGES.sendFailed);
    } finally {
      setSending(false);
    }
  };

  const verify = async () => {
    try {
      const res = await authApi.verifyResetSms(normalizePhone(phone), code);
      setResetToken(res.resetToken);
      setCodeError(undefined);
      timer.stop();
    } catch (e) {
      setCodeError(e instanceof ApiError && e.status === 400 ? MESSAGES.codeWrong : MESSAGES.network);
    }
  };

  const handleNext = () => {
    if (!resetToken) return;
    navigate(ROUTES.ResetPasswordPage, { state: { resetToken } });
  };

  return (
    <AuthScreen
      step={{ prev: true, next: 'muted' }}
      onSubmit={handleNext}
      footer={
        <Button type="submit" className={styles.button} disabled={!resetToken}>
          인증완료
        </Button>
      }
    >
      <div className={styles.header}>
        <PageHeader
          title={'비밀번호를 재설정하려면\n확인 코드를 입력해주세요.'}
          description="이 계정과 연동된 전화번호로 SMS를 전송할게요."
        />
      </div>

      <div className={styles.form}>
        <TextField
          label="전화번호"
          type="tel"
          inputMode="numeric"
          autoComplete="tel"
          maxLength={13}
          value={phone}
          onChange={(e) => {
            setPhone(e.target.value.replace(/[^\d-]/g, ''));
            setPhoneError(undefined);
            if (sent) {
              setSent(false);
              setResetToken(undefined);
              timer.stop();
            }
          }}
          error={phoneError}
          suffix={
            <PillButton onClick={send} disabled={sending || phone.length === 0 || !!resetToken}>
              {sent ? '재전송' : '전송'}
            </PillButton>
          }
        />
        {sent && (
          <OtpField
            label="인증번호"
            value={code}
            onChange={(v) => {
              setCode(v);
              setCodeError(undefined);
            }}
            onConfirm={verify}
            timerLabel={timer.label}
            expired={timer.expired}
            verified={!!resetToken}
            error={codeError}
          />
        )}
      </div>
    </AuthScreen>
  );
}
