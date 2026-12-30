// 담당: A | 피그마: 19-A 보호자 상황 확인(SOS 요청)
import { ASSETS } from '@/shared/assets';
import { PageHeader } from '@/shared/ui';
import { guardianViewApi } from '../api';
import {
  AddressCopyBar,
  DetectionCauseCard,
  EventTimeline,
  GuardianCallActions,
  GuardianStateView,
  StaticMapCard,
} from '../components';
import { useGuardianData } from '../useGuardianData';
import styles from './GuardianSosStatusPage.module.css';

export function GuardianSosStatusPage() {
  const state = useGuardianData(guardianViewApi.getSosStatus);

  if (state.status === 'loading') return <GuardianStateView />;
  if (state.status === 'error') return <GuardianStateView message={state.message} />;
  const { data } = state;

  return (
    <main className={styles.screen}>
      <div className={styles.content}>
        <PageHeader
          align="left"
          eyebrow="이동중 위험 SOS요청"
          title={`${data.userName}님의 상태를 확인해주세요`}
          description="위치와 녹음은 인증을 마친 보호자에게만 공개돼요."
        />
        <div className={styles.cause}>
          <DetectionCauseCard causes={data.causes} />
        </div>
        <div className={styles.map}>
          <StaticMapCard src={data.mapImageUrl ?? ASSETS.mapSos} alt={`${data.userName}님의 마지막 위치 지도`} />
        </div>
        <div className={styles.address}>
          <AddressCopyBar address={data.address} />
        </div>
        <div className={styles.timeline}>
          <EventTimeline events={data.timeline} />
        </div>
      </div>
      <div className={styles.footer}>
        <GuardianCallActions userName={data.userName} userPhone={data.userPhone} />
      </div>
    </main>
  );
}
