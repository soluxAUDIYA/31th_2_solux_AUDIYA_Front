// 담당: A
// 보호자가 SMS 링크로 들어와 보는 화면(18·19)의 데이터

/** 18 보호자 알림 */
export interface GuardianAlert {
  userName: string;          // 김지아
  reasonLabel: string;       // 무응답 & 경로 이탈
  summary: string;           // 안전 확인 요청에 응답이 없어요
  placeName: string;         // 역삼역 인근
  lastUpdatedAt: string;     // 21:43:05
}

/** 19-A 상황 확인 (SOS) */
export interface GuardianSosStatus {
  userName: string;
  userPhone: string;
  causes: { title: string; detail: string }[];
  address: string;
  mapImageUrl?: string;
  timeline: { time: string; text: string }[];
}

/** 19-B 안전 귀가 리포트 */
export interface GuardianSafeReturn {
  userName: string;
  totalMinutes: number;
  distanceKm: number;
  cctvCount: number;
  safeStoreCount: number;
  smartLightRatio: number;   // %
  message?: string;          // 사용자가 보낸 귀가 완료 메시지
  mapImageUrl?: string;
}
