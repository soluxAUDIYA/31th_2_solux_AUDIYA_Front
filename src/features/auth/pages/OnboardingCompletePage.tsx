// 담당: A | 피그마: 05 온보딩 완료 페이지
// "시작하기" → 07 홈. 가입 중 임시 저장값은 여기서 지웁니다.
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/app/routes';
import { ASSETS } from '@/shared/assets';
import { Button, StepIndicator } from '@/shared/ui';
import { NightSky } from '../components';
import { useSignUpFlow } from '../hooks';
import styles from './OnboardingCompletePage.module.css';

export function OnboardingCompletePage() {
  const navigate = useNavigate();
  const { clear } = useSignUpFlow();

  useEffect(() => {
    clear();
  }, [clear]);

  return (
    <main className={styles.screen}>
      <NightSky />
      <div className={styles.step}>
        <StepIndicator prev />
      </div>
      <div className={styles.content}>
        <h1 className={styles.title}>회원가입 완료</h1>
        <img className={styles.owl} src={ASSETS.owlCheer} alt="" width={201} height={201} />
        <p className={styles.text}>
          실제 가상의 안심 귀가 통화 음성과 함께,
          <br />
          안전한 귀가를 시작해보세요.
        </p>
      </div>
      <div className={styles.footer}>
        <Button className={styles.button} onClick={() => navigate(ROUTES.HomePage, { replace: true })}>
          시작하기
        </Button>
      </div>
    </main>
  );
}
