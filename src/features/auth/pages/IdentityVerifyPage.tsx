// 담당: A | 피그마: 03 회원가입 - 가입 및 안심 본인인증
// 이름(실명) → 전화번호 전송 → 인증번호 6자리 확인 → 다음
// 목업 인증번호: 123456
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/app/routes';
import { ApiError } from '@/shared/lib/apiClient';
import { isValidPhone } from '@/shared/lib/validators';
import { Button, OtpField, PageHeader, PillButton, TextField } from '@/shared/ui';
import { authApi } from '../api';
import { AuthScreen } from '../components';
import { useOtpTimer, useSignUpFlow } from '../hooks';
import styles from './IdentityVerifyPage.module.css';

const MSG = {
  phoneInvalid: '올바른 휴대전화 번호를 입력해 주세요.',
  codeWrong: '인증번호가 일치하지 않습니다.',
  sendFailed: '인증번호를 보내지 못했습니다. 잠시 후 다시 시도해 주세요.',
  verifyFailed: '인증에 실패했습니다. 잠시 후 다시 시도해 주세요.',
};

export function IdentityVerifyPage() {
  const navigate = useNavigate();
  const { draft, update } = useSignUpFlow();
  const timer = useOtpTimer(180);

  const [name, setName] = useState(draft.name ?? '');
  const [phone, setPhone] = useState(draft.phone ?? '');
  const [phoneError, setPhoneError] = useState<string>();
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const [code, setCode] = useState('');
  const [codeError, setCodeError] = useState<string>();
  const [verified, setVerified] = useState(false);

  const sendCode = async () => {
    if (!isValidPhone(phone)) {
      setPhoneError(MSG.phoneInvalid);
      return;
    }
    setPhoneError(undefined);
    setSending(true);
    try {
      await authApi.sendSms(phone);
      setSent(true);
      setCode('');
      setCodeError(undefined);
      timer.start();
    } catch {
      setPhoneError(MSG.sendFailed);
    } finally {
      setSending(false);
    }
  };

  const verifyCode = async () => {
    try {
      await authApi.verifySms(phone, code);
      setVerified(true);
      setCodeError(undefined);
      timer.stop();
    } catch (e) {
      setCodeError(e instanceof ApiError && e.status === 400 ? MSG.codeWrong : MSG.verifyFailed);
    }
  };

  const handlePhoneChange = (value: string) => {
    setPhone(value.replace(/[^\d-]/g, ''));
    setPhoneError(undefined);
    // 번호를 바꾸면 인증을 다시 받아야 함
    if (sent || verified) {
      setSent(false);
      setVerified(false);
      setCode('');
      timer.stop();
    }
  };

  const canNext = name.trim().length > 0 && verified;

  const handleNext = () => {
    if (!canNext) return;
    update({ name: name.trim(), phone, phoneVerified: true });
    navigate(ROUTES.AccountCreatePage);
  };

  return (
    <AuthScreen
      step={{ prev: true, next: 'muted' }}
      onSubmit={handleNext}
      footer={
        <Button type="submit" disabled={!canNext}>
          인증 완료 및 다음
        </Button>
      }
    >
      <div className={styles.header}>
        <PageHeader
          title="가입 및 안심 본인인증"
          description={'귀가 서비스를 악용한 가해 범죄 방지 및\n안심 프로필 인증을 위해 본인인증 단계를 필수로 거칩니다.'}
        />
      </div>

      <div className={styles.form}>
        <TextField
          label="이름(실명)"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <TextField
          label="전화번호"
          type="tel"
          inputMode="numeric"
          autoComplete="tel"
          maxLength={13}
          value={phone}
          onChange={(e) => handlePhoneChange(e.target.value)}
          error={phoneError}
          suffix={
            <PillButton onClick={sendCode} disabled={sending || phone.length === 0 || verified}>
              {sent ? '재전송' : '전송'}
            </PillButton>
          }
        />

        {sent && (
          <OtpField
            value={code}
            onChange={(v) => {
              setCode(v);
              setCodeError(undefined);
            }}
            onConfirm={verifyCode}
            onResend={verified ? undefined : sendCode}
            timerLabel={timer.label}
            expired={timer.expired}
            verified={verified}
            error={codeError}
          />
        )}
      </div>
    </AuthScreen>
  );
}
