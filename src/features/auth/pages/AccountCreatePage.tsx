// 담당: A | 피그마: 03 회원가입 - 닉네임 및 비밀번호 생성
// 닉네임(한글·영문·숫자 2~12자), 비밀번호(영문·숫자·특수문자 8~20자), 비밀번호 확인
// "가입 완료 및 다음" → 가입 API 호출 → 04 비상연락처 설정
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/app/routes';
import { ApiError } from '@/shared/lib/apiClient';
import { MESSAGES, isValidNickname, isValidPassword, normalizePhone } from '@/shared/lib/validators';
import { Button, PageHeader, PasswordField, TextField } from '@/shared/ui';
import { authApi, tokenStorage } from '../api';
import { AuthScreen } from '../components';
import { useRequireStep, useSignUpFlow } from '../hooks';
import styles from './AccountCreatePage.module.css';

export function AccountCreatePage() {
  const navigate = useNavigate();
  const { draft, update } = useSignUpFlow();
  useRequireStep(!!draft.phoneVerified, ROUTES.IdentityVerifyPage);

  const [nickname, setNickname] = useState(draft.nickname ?? '');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [touched, setTouched] = useState({ nickname: false, password: false, confirm: false });
  const [submitError, setSubmitError] = useState<string>();
  const [loading, setLoading] = useState(false);

  const errors = {
    nickname: !isValidNickname(nickname) ? MESSAGES.nickname : undefined,
    password: !isValidPassword(password) ? MESSAGES.password : undefined,
    confirm: confirm !== password ? MESSAGES.passwordMismatch : undefined,
  };
  const show = (k: keyof typeof touched) => (touched[k] ? errors[k] : undefined);
  const valid = !errors.nickname && !errors.password && !errors.confirm && confirm !== '';

  const handleSubmit = async () => {
    setTouched({ nickname: true, password: true, confirm: true });
    if (!valid || loading) return;
    setLoading(true);
    setSubmitError(undefined);
    try {
      const { accessToken } = await authApi.signUp({
        name: draft.name ?? '',
        phone: normalizePhone(draft.phone ?? ''),
        nickname,
        password,
      });
      tokenStorage.save(accessToken, true);
      update({ nickname, signedUp: true });
      navigate(ROUTES.EmergencySetupPage);
    } catch (e) {
      setSubmitError(e instanceof ApiError && e.message ? e.message : MESSAGES.network);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthScreen
      step={{ prev: true, next: 'muted' }}
      onSubmit={handleSubmit}
      footer={
        <Button type="submit" disabled={loading}>
          가입 완료 및 다음
        </Button>
      }
    >
      <div className={styles.header}>
        <PageHeader title="닉네임 및 비밀번호 생성" />
      </div>

      <div className={styles.form}>
        <TextField
          label="닉네임"
          maxLength={12}
          autoComplete="nickname"
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, nickname: true }))}
          error={show('nickname')}
        />
        <PasswordField
          label="비밀번호"
          autoComplete="new-password"
          maxLength={20}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, password: true }))}
          error={show('password')}
        />
        <PasswordField
          label="비밀번호 확인"
          autoComplete="new-password"
          maxLength={20}
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, confirm: true }))}
          error={show('confirm') ?? submitError}
        />
      </div>
    </AuthScreen>
  );
}
