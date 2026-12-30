// 담당: A
// 회원가입·로그인·인증번호 API. 경로와 응답 형식은 백엔드 명세가 나오면 맞춰 수정하세요.
import type { Guardian } from '@/entities/guardian';
import type { SafetyPhrases } from '@/entities/safety';
import { apiClient } from '@/shared/lib/apiClient';

export interface LoginRequest {
  phone: string; // 피그마 06-1: 전화번호로 로그인
  password: string;
}
export interface TokenResponse {
  accessToken: string;
}
export interface SignUpRequest {
  name: string;
  phone: string;
  nickname: string;
  password: string;
}
export interface EmergencySetupRequest {
  guardians: Pick<Guardian, 'name' | 'phone' | 'priority'>[];
  phrases: SafetyPhrases;
}

const post = <T>(path: string, body: unknown) =>
  apiClient<T>(path, { method: 'POST', body: JSON.stringify(body) });

export const authApi = {
  login: (body: LoginRequest) => post<TokenResponse>('/api/auth/login', body),

  // 03 본인인증
  sendSms: (phone: string) => post<{ expiresIn: number }>('/api/auth/sms/send', { phone }),
  verifySms: (phone: string, code: string) => post<{ verified: boolean }>('/api/auth/sms/verify', { phone, code }),

  // 03 닉네임·비밀번호 → 가입
  signUp: (body: SignUpRequest) => post<TokenResponse>('/api/auth/signup', body),

  // 04 비상연락처·안전 문구
  saveEmergencySetup: (body: EmergencySetupRequest) => post<{ ok: true }>('/api/me/emergency-setup', body),

  // 06-2·06-3 비밀번호 재설정
  sendResetSms: (phone: string) => post<{ expiresIn: number }>('/api/auth/password-reset/sms/send', { phone }),
  verifyResetSms: (phone: string, code: string) =>
    post<{ resetToken: string }>('/api/auth/password-reset/sms/verify', { phone, code }),
  resetPassword: (resetToken: string, password: string) =>
    post<{ ok: true }>('/api/auth/password-reset', { resetToken, password }),
};

// 로그인 토큰 저장: "로그인 상태 유지"면 localStorage, 아니면 sessionStorage
const TOKEN_KEY = 'audiya.accessToken';

export const tokenStorage = {
  save(token: string, keepLogin: boolean) {
    try {
      (keepLogin ? localStorage : sessionStorage).setItem(TOKEN_KEY, token);
    } catch {
      /* noop */
    }
  },
  get(): string | null {
    try {
      return localStorage.getItem(TOKEN_KEY) ?? sessionStorage.getItem(TOKEN_KEY);
    } catch {
      return null;
    }
  },
  clear() {
    try {
      localStorage.removeItem(TOKEN_KEY);
      sessionStorage.removeItem(TOKEN_KEY);
    } catch {
      /* noop */
    }
  },
};
