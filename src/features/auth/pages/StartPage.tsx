// 담당: A | 피그마: 01 최초 시작 페이지
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/app/routes';
import { Button, Logo } from '@/shared/ui';
import styles from './StartPage.module.css';

export function StartPage() {
  const navigate = useNavigate();
  return (
    <main className={styles.screen}>
      <div className={styles.logoArea}>
        <Logo tone="dark" width={186.5} />
      </div>
      <div className={styles.actions}>
        <Button variant="light" onClick={() => navigate(ROUTES.LoginPage)}>
          로그인
        </Button>
        <Button variant="dark" onClick={() => navigate(ROUTES.PermissionPage)}>
          회원가입
        </Button>
      </div>
    </main>
  );
}
