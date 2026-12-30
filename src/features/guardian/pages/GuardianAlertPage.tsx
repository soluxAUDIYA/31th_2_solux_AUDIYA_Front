// 담당: A | 피그마: 18 보호자 SMS 알림
// 보호자가 위험확인 문자의 링크를 누르면 처음 보는 화면. "위치 확인" → 19-A
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/app/routes';
import { ASSETS } from '@/shared/assets';
import { guardianViewApi } from '../api';
import { GuardianStateView } from '../components';
import { useGuardianData } from '../useGuardianData';
import styles from './GuardianAlertPage.module.css';

export function GuardianAlertPage() {
  const navigate = useNavigate();
  const state = useGuardianData(guardianViewApi.getAlert);

  if (state.status === 'loading') return <GuardianStateView />;
  if (state.status === 'error') return <GuardianStateView message={state.message} />;
  const { data, token } = state;

  return (
    <main className={styles.screen}>
      <header className={styles.brand}>
        <img src={ASSETS.owlFace} alt="" width={85} height={85} />
        <p className={styles.brandName}>어디야</p>
      </header>

      <section className={styles.card}>
        <h1 className={styles.title}>
          [어디야]
          <br />
          {data.userName}님의 안전 확인이 필요해요
        </h1>
        <p className={styles.summary}>{data.summary}</p>
        <span className={styles.reason}>{data.reasonLabel}</span>

        <hr className={styles.divider} />

        <div className={styles.place}>
          <span className={styles.pin} aria-hidden>
            <img src={ASSETS.pinCircle} alt="" width={30} height={29} />
            <img className={styles.pinMarker} src={ASSETS.pinMarker} alt="" width={16} height={19} />
          </span>
          <strong className={styles.placeName}>{data.placeName}</strong>
          <span className={styles.updated}>마지막 위치 갱신 {data.lastUpdatedAt}</span>
        </div>

        <p className={styles.guidance}>
          긴급 시 112에 직접 연락하시길 바라겠습니다
          <br />
          자동 경찰 신고는 진행되지 않습니다
        </p>

        <button
          type="button"
          className={styles.cta}
          onClick={() => navigate(`${ROUTES.GuardianSosStatusPage}?t=${encodeURIComponent(token)}`)}
        >
          위치 확인 ↗
        </button>
      </section>
    </main>
  );
}
