// 담당: A | 피그마: 19-B 보호자 상황 확인(안전 귀가)
import { ASSETS } from '@/shared/assets';
import { PageHeader } from '@/shared/ui';
import { guardianViewApi } from '../api';
import { GuardianStateView, SafeReturnStats, StaticMapCard } from '../components';
import { useGuardianData } from '../useGuardianData';
import styles from './GuardianSafeReturnPage.module.css';

export function GuardianSafeReturnPage() {
  const state = useGuardianData(guardianViewApi.getSafeReturn);

  if (state.status === 'loading') return <GuardianStateView />;
  if (state.status === 'error') return <GuardianStateView message={state.message} />;
  const { data } = state;

  return (
    <main className={styles.screen}>
      <PageHeader
        align="left"
        eyebrow={`${data.userName}님`}
        eyebrowTone="safe"
        title="안전 귀가 완료 리포트"
        description="목적지까지 안전하게 도착했어요!"
        descriptionTone="sub2"
      />
      <div className={styles.map}>
        <StaticMapCard src={data.mapImageUrl ?? ASSETS.mapSafe} alt={`${data.userName}님의 귀가 경로 지도`} />
      </div>
      <div className={styles.stats}>
        <SafeReturnStats data={data} />
      </div>
    </main>
  );
}
