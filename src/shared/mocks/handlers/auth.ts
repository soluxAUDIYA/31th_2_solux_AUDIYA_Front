// 담당: A
// 목업 규칙
//  - 인증번호: "123456"이면 성공, 그 외 실패 (본인인증·비밀번호 재설정 공통)
//  - 로그인: 비밀번호가 "wrong"이면 실패, 그 외 성공
//  - 비밀번호 재설정: 01000000000 은 "가입되지 않은 번호"로 실패
import { http, HttpResponse, delay } from 'msw';

export const MOCK_SMS_CODE = '123456';

type Body = Record<string, string | undefined>;
const body = async (request: Request) => (await request.json()) as Body;

export const authHandlers = [
  http.post('/api/auth/login', async ({ request }) => {
    await delay(300);
    const { password } = await body(request);
    if (password === 'wrong') {
      return HttpResponse.text('전화번호 또는 비밀번호가 올바르지 않습니다.', { status: 401 });
    }
    return HttpResponse.json({ accessToken: 'mock-token' });
  }),

  http.post('/api/auth/sms/send', async () => {
    await delay(300);
    return HttpResponse.json({ expiresIn: 180 });
  }),

  http.post('/api/auth/sms/verify', async ({ request }) => {
    await delay(300);
    const { code } = await body(request);
    if (code !== MOCK_SMS_CODE) return HttpResponse.text('인증번호가 일치하지 않습니다.', { status: 400 });
    return HttpResponse.json({ verified: true });
  }),

  http.post('/api/auth/signup', async () => {
    await delay(400);
    return HttpResponse.json({ accessToken: 'mock-token' });
  }),

  http.post('/api/me/emergency-setup', async () => {
    await delay(400);
    return HttpResponse.json({ ok: true });
  }),

  http.post('/api/auth/password-reset/sms/send', async ({ request }) => {
    await delay(300);
    const { phone } = await body(request);
    if (phone === '01000000000') return HttpResponse.text('가입되지 않은 전화번호입니다.', { status: 404 });
    return HttpResponse.json({ expiresIn: 180 });
  }),

  http.post('/api/auth/password-reset/sms/verify', async ({ request }) => {
    await delay(300);
    const { code } = await body(request);
    if (code !== MOCK_SMS_CODE) return HttpResponse.text('인증번호가 일치하지 않습니다.', { status: 400 });
    return HttpResponse.json({ resetToken: 'mock-reset-token' });
  }),

  http.post('/api/auth/password-reset', async () => {
    await delay(300);
    return HttpResponse.json({ ok: true });
  }),
];
