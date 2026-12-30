// 담당: A | 피그마: 04-1 비상연락처 설정(추가하기 클릭 시), 15 비상연락처 관리(C)
// 보호자 이름 + 전화번호 → 인증문자 전송 → 인증번호 확인.
// 버튼은 화면마다 다르므로 넣지 않았습니다. onChange로 받은 값이 있을 때 "보호자 인증 완료" 버튼을 켜세요.
//
// 사용 예)
//   const [result, setResult] = useState<VerifiedGuardian | null>(null);
//   <GuardianVerifyForm onChange={setResult} blockedPhones={[내 번호, ...이미 등록된 번호]} />
//   <Button disabled={!result} onClick={() => save(result!)}>보호자 인증 완료</Button>
import { useEffect, useState } from 'react';
import { ASSETS } from '@/shared/assets';
import { ApiError } from '@/shared/lib/apiClient';
import { useOtpTimer } from '@/shared/lib/useOtpTimer';
import { MESSAGES, isValidPhone, normalizePhone } from '@/shared/lib/validators';
import { OtpField, PillButton, TextField } from '@/shared/ui';
import { guardianApi } from './api';
import type { VerifiedGuardian } from './types';
import styles from './GuardianVerifyForm.module.css';

export interface GuardianVerifyFormProps {
  initialName?: string;
  initialPhone?: string;
  /** 인증이 끝나고 이름이 있으면 값, 아니면 null */
  onChange: (result: VerifiedGuardian | null) => void;
  /** 등록할 수 없는 번호 (내 번호, 이미 등록된 보호자 번호) */
  blockedPhones?: string[];
}

export function GuardianVerifyForm({
  initialName = '',
  initialPhone = '',
  onChange,
  blockedPhones = [],
}: GuardianVerifyFormProps) {
  const timer = useOtpTimer(180);
  const [name, setName] = useState(initialName);
  const [nameTouched, setNameTouched] = useState(false);
  const [phone, setPhone] = useState(initialPhone);
  const [phoneError, setPhoneError] = useState<string>();
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [code, setCode] = useState('');
  const [codeError, setCodeError] = useState<string>();
  const [verified, setVerified] = useState(false);

  const nameError = nameTouched && name.trim() === '' ? MESSAGES.name : undefined;

  useEffect(() => {
    onChange(verified && name.trim() ? { name: name.trim(), phone: normalizePhone(phone) } : null);
    // onChange는 부모에서 매번 새로 만들어질 수 있어 의존성에서 뺍니다.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [verified, name, phone]);

  const send = async () => {
    if (!isValidPhone(phone)) {
      setPhoneError(MESSAGES.guardianPhone);
      return;
    }
    if (blockedPhones.map(normalizePhone).includes(normalizePhone(phone))) {
      setPhoneError('이미 등록된 번호예요. 다른 번호를 입력해 주세요.');
      return;
    }
    setPhoneError(undefined);
    setSending(true);
    try {
      await guardianApi.sendSms(normalizePhone(phone));
      setSent(true);
      setCode('');
      setCodeError(undefined);
      timer.start();
    } catch {
      setPhoneError(MESSAGES.sendFailed);
    } finally {
      setSending(false);
    }
  };

  const verify = async () => {
    try {
      await guardianApi.verifySms(normalizePhone(phone), code);
      setVerified(true);
      setCodeError(undefined);
      timer.stop();
    } catch (e) {
      setCodeError(e instanceof ApiError && e.status === 400 ? MESSAGES.codeWrong : MESSAGES.network);
    }
  };

  const changePhone = (value: string) => {
    setPhone(value.replace(/[^\d-]/g, ''));
    setPhoneError(undefined);
    if (sent || verified) {
      setSent(false);
      setVerified(false);
      setCode('');
      timer.stop();
    }
  };

  return (
    <div className={styles.form}>
      <TextField
        label="이름(실명)"
        autoComplete="off"
        value={name}
        onChange={(e) => setName(e.target.value)}
        onBlur={() => setNameTouched(true)}
        error={nameError}
      />

      <TextField
        label="보호자 전화번호"
        type="tel"
        inputMode="numeric"
        maxLength={13}
        value={phone}
        onChange={(e) => changePhone(e.target.value)}
        error={phoneError}
        suffix={
          <PillButton onClick={send} disabled={sending || phone.length === 0 || verified}>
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
          onConfirm={verify}
          onResend={verified ? undefined : send}
          timerLabel={timer.label}
          expired={timer.expired}
          verified={verified}
          error={codeError}
        />
      )}

      <p className={styles.notice}>
        <img src={ASSETS.iconWarning} alt="" width={19} height={17} />
        <span>
          인증된 회원 정보는 긴급 시 경찰(112)과의 신속 연계를 위한
          <br />
          본인 확인 용도로만 엄격하게 관리·제한됩니다.
        </span>
      </p>
    </div>
  );
}
