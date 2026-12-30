// 담당: A | 피그마: 06-3 비밀번호 재설정
// 06-2에서 받은 재설정 토큰으로 새 비밀번호 저장 → 로그인 화면
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ROUTES } from '@/app/routes';
import { MESSAGES, isValidPassword } from '@/shared/lib/validators';
import { Button, PageHeader, PasswordField } from '@/shared/ui';
import { authApi } from '../api';
import { AuthScreen } from '../components';
import { useRequireStep } from '../hooks';
import styles from './ResetPasswordPage.module.css';

export function ResetPasswordPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const resetToken = (location.state as { resetToken?: string } | null)?.resetToken;
  useRequireStep(!!resetToken, ROUTES.ResetVerifyPage);

  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [touched, setTouched] = useState({ password: false, confirm: false });
  const [submitError, setSubmitError] = useState<string>();
  const [loading, setLoading] = useState(false);

  const errors = {
    password: !isValidPassword(password) ? MESSAGES.password : undefined,
    confirm: confirm !== password ? MESSAGES.passwordMismatch : undefined,
  };
  const valid = !errors.password && !errors.confirm && confirm !== '';

  const handleSubmit = async () => {
    setTouched({ password: true, confirm: true });
    if (!valid || loading) return;
    setLoading(true);
    setSubmitError(undefined);
    try {
      await authApi.resetPassword(resetToken ?? '', password);
      navigate(ROUTES.LoginPage, { replace: true, state: { passwordChanged: true } });
    } catch {
      setSubmitError(MESSAGES.network);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthScreen
      step={{ prev: true }}
      onSubmit={handleSubmit}
      footer={
        <Button type="submit" disabled={loading}>
          비밀번호 변경하기
        </Button>
      }
    >
      <div className={styles.header}>
        <PageHeader title="비밀번호 변경하기" />
      </div>
      <div className={styles.form}>
        <PasswordField
          label="새 비밀번호"
          autoComplete="new-password"
          maxLength={20}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, password: true }))}
          error={touched.password ? errors.password : undefined}
        />
        <PasswordField
          label="비밀번호 확인"
          autoComplete="new-password"
          maxLength={20}
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, confirm: true }))}
          error={(touched.confirm ? errors.confirm : undefined) ?? submitError}
        />
      </div>
    </AuthScreen>
  );
}
