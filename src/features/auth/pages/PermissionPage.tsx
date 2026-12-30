// 담당: A | 피그마: 02 약관 및 개인정보 동의
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/app/routes';
import { ASSETS } from '@/shared/assets';
import { Button, Logo } from '@/shared/ui';
import { AuthScreen, PermissionItem } from '../components';
import { useSignUpFlow } from '../hooks';
import styles from './PermissionPage.module.css';

const PERMISSIONS = [
  {
    icon: ASSETS.iconLocation,
    iconSize: { width: 17, height: 21 },
    title: '실시간 위치',
    description: '안심 귀가 경로 안내 및 보호자에게 실시간 위치를\n중단 없이 전송하기 위해 항상 허용이 필요합니다.',
  },
  {
    icon: ASSETS.iconMic,
    iconSize: { width: 19, height: 19 },
    title: '마이크 및 음성 인식',
    description: "AI와의 자연스러운 통화 및 가상 통화 중 '살려주세요' 등\n비상 음성을 빠르게 분석합니다.",
  },
  {
    icon: ASSETS.iconMessage,
    iconSize: { width: 17, height: 17 },
    title: '비상 SOS 긴급 문자',
    description: '위험 상황 자동 감지 시 설정한 보호자에게\n즉시 긴급 SOS 위치 문자를 발송합니다.',
  },
];

/** 브라우저에서 받을 수 있는 권한(위치·마이크)을 요청합니다. 거부해도 다음 단계로 진행합니다. */
async function requestBrowserPermissions() {
  const location = new Promise<void>((resolve) => {
    if (!('geolocation' in navigator)) return resolve();
    navigator.geolocation.getCurrentPosition(
      () => resolve(),
      () => resolve(),
      { timeout: 10000 },
    );
  });
  const mic = (async () => {
    try {
      const stream = await navigator.mediaDevices?.getUserMedia({ audio: true });
      stream?.getTracks().forEach((t) => t.stop());
    } catch {
      /* 거부 또는 미지원 */
    }
  })();
  await Promise.all([location, mic]);
}

export function PermissionPage() {
  const navigate = useNavigate();
  const { update } = useSignUpFlow();
  const [loading, setLoading] = useState(false);

  const handleAgree = async () => {
    setLoading(true);
    await requestBrowserPermissions();
    update({ permissionsAgreed: true });
    navigate(ROUTES.IdentityVerifyPage);
  };

  return (
    <AuthScreen
      step={{ next: true }}
      footer={
        <Button onClick={handleAgree} disabled={loading}>
          동의하고 귀가 시작하기
        </Button>
      }
    >
      <div className={styles.intro}>
        <Logo tone="yellow" width={136.3} />
        <p className={styles.lead}>
          안전하고 편리한 서비스를 위해
          <br />
          아래 접근 권한의 허용이 필요합니다
        </p>
      </div>

      <section className={styles.section} aria-labelledby="permission-title">
        <h2 id="permission-title" className={styles.sectionTitle}>
          안전 작동을 위한 권한 안내
        </h2>
        <ul className={styles.list}>
          {PERMISSIONS.map((p) => (
            <PermissionItem key={p.title} {...p} />
          ))}
        </ul>
        <p className={styles.notice}>
          <img src={ASSETS.iconWarning} alt="" width={19} height={17} />
          None-Click 위기 감지 및 실시간 AI 통화가 활성화됩니다.
        </p>
      </section>
    </AuthScreen>
  );
}
