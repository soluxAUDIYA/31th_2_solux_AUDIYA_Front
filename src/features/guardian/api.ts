// 담당: A
// SMS 링크의 토큰(?t=...)으로 보호자 화면 데이터를 불러옵니다. 로그인 없이 열리는 화면입니다.
import { apiClient } from '@/shared/lib/apiClient';
import type { GuardianAlert, GuardianSafeReturn, GuardianSosStatus } from './types';

const q = (token: string) => `?t=${encodeURIComponent(token)}`;

export const guardianViewApi = {
  getAlert: (token: string) => apiClient<GuardianAlert>(`/api/guardian-view/alert${q(token)}`),
  getSosStatus: (token: string) => apiClient<GuardianSosStatus>(`/api/guardian-view/sos${q(token)}`),
  getSafeReturn: (token: string) => apiClient<GuardianSafeReturn>(`/api/guardian-view/safe-return${q(token)}`),
};
