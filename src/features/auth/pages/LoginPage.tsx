// 담당: A | 피그마: 06-1 로그인
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ROUTES } from '@/app/routes';
import { ASSETS } from '@/shared/assets';
import { ApiError } from '@/shared/lib/apiClient';
import { normalizePhone } from '@/shared/lib/validators';
import { Button, PageHeader, PasswordField, TextField } from '@/shared/ui';
import { authApi, tokenStorage } from '../api';
import { AuthScreen, KeepLoginCheckbox } from '../components';
import styles from './LoginPage.module.css';

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const passwordChanged = !!(location.state as { passwordChanged?: boolean } | null)?.passwordChanged;
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [keepLogin, setKeepLogin] = useState(true);
  const [error, setError] = useState<string>();
  const [loading, setLoading] = useState(false);

  const canSubmit = phone.trim() !== '' && password !== '' && !loading;

  const handleSubmit = async () => {
    if (!canSubmit) return;
    setLoading(true);
    setError(undefined);
    try {
      const { accessToken } = await authApi.login({ phone: normalizePhone(phone), password });
      tokenStorage.save(accessToken, keepLogin);
      navigate(ROUTES.HomePage, { replace: true });
    } catch (e) {
      setError(e instanceof ApiError && e.message ? e.message : '로그인에 실패했습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthScreen
      step={{ next: true }}
      onSubmit={handleSubmit}
      footer={
        <Button type="submit" disabled={!canSubmit}>
          시작하기
        </Button>
      }
    >
      <div className={styles.header}>
        <PageHeader
          title="로그인하기"
          description={
            '귀가 서비스를 악용한 가해 범죄 방지 및 안심 프로필 인증을 위해\n본인인증 단계를 필수로 거친 후 로그인을 진행합니다.'
          }
        />
      </div>

      <div className={styles.form}>
        {passwordChanged && (
          <p className={styles.notice} role="status">
            비밀번호가 변경되었어요. 새 비밀번호로 로그인해 주세요.
          </p>
        )}
        <TextField
          label="전화번호"
          type="tel"
          inputMode="numeric"
          autoComplete="username"
          maxLength={13}
          value={phone}
          onChange={(e) => setPhone(e.target.value.replace(/[^\d-]/g, ''))}
        />
        <PasswordField
          label="비밀번호"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={error}
        />
        <div className={styles.keep}>
          <KeepLoginCheckbox checked={keepLogin} onChange={setKeepLogin} />
        </div>
      </div>

      <nav className={styles.links} aria-label="계정 도움">
        <button type="button" className={`${styles.link} ${styles.reset}`} onClick={() => navigate(ROUTES.ResetVerifyPage)}>
          <img src={ASSETS.iconLock} alt="" width={9} height={12} />
          비밀번호 재설정
        </button>
        <span className={styles.divider} aria-hidden />
        <button type="button" className={styles.link} onClick={() => navigate(ROUTES.PermissionPage)}>
          <img src={ASSETS.iconUser} alt="" width={10} height={10} />
          회원가입
        </button>
      </nav>
    </AuthScreen>
  );
}
