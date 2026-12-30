// 담당: A
// 보호자 휴대폰 인증 (04-1 회원가입, 15 마이페이지에서 공통 사용)
import { apiClient } from '@/shared/lib/apiClient';

export const guardianApi = {
  sendSms: (phone: string) =>
    apiClient<{ expiresIn: number }>('/api/guardians/sms/send', {
      method: 'POST',
      body: JSON.stringify({ phone }),
    }),
  verifySms: (phone: string, code: string) =>
    apiClient<{ verified: boolean }>('/api/guardians/sms/verify', {
      method: 'POST',
      body: JSON.stringify({ phone, code }),
    }),
};
