// 담당: A
// 목업 규칙
//  - 보호자 인증번호: "123456"이면 성공
//  - 보호자 화면 링크 토큰: "expired"면 만료 링크(410), 그 외는 피그마 예시 데이터
import { http, HttpResponse, delay } from 'msw';
import { MOCK_SMS_CODE } from './auth';

const expired = (request: Request) => new URL(request.url).searchParams.get('t') === 'expired';
const gone = () => HttpResponse.text('만료된 링크', { status: 410 });

export const guardianHandlers = [
  http.post('/api/guardians/sms/send', async () => {
    await delay(300);
    return HttpResponse.json({ expiresIn: 180 });
  }),

  http.post('/api/guardians/sms/verify', async ({ request }) => {
    await delay(300);
    const { code } = (await request.json()) as { code?: string };
    if (code !== MOCK_SMS_CODE) return HttpResponse.text('인증번호가 일치하지 않습니다.', { status: 400 });
    return HttpResponse.json({ verified: true });
  }),

  http.get('/api/guardian-view/alert', async ({ request }) => {
    await delay(200);
    if (expired(request)) return gone();
    return HttpResponse.json({
      userName: '김지아',
      reasonLabel: '무응답 & 경로 이탈',
      summary: '안전 확인 요청에 응답이 없어요',
      placeName: '역삼역 인근',
      lastUpdatedAt: '21:43:05',
    });
  }),

  http.get('/api/guardian-view/sos', async ({ request }) => {
    await delay(200);
    if (expired(request)) return gone();
    return HttpResponse.json({
      userName: '김지아',
      userPhone: '010-1234-5678',
      causes: [
        { title: '위험 알림 발동 · 현재 상태 확인 필요', detail: '감지 원인 · 경로 이탈 후 AI 질문 무응답' },
        { title: '위치 갱신 지연 · 마지막 위치 표시', detail: '위치가 새로 갱신되지 않았어요. 연결 상실은 안전을 의미하지 않아요.' },
      ],
      address: '서울 특별시 강남구 테헤란로 412',
      timeline: [
        { time: '21:43:05', text: '경로 이탈 관측' },
        { time: '21:43:05', text: 'AI 안전 확인 시작' },
        { time: '21:43:20', text: '무응답 · 10초 카운트다운' },
        { time: '21:43:30', text: 'SOS / 고음질 배경 녹음 시작' },
        { time: '21:43:31', text: 'SMS 발송 요청 완료(수신 확인 아님)' },
      ],
    });
  }),

  http.get('/api/guardian-view/safe-return', async ({ request }) => {
    await delay(200);
    if (expired(request)) return gone();
    return HttpResponse.json({
      userName: '신정원',
      totalMinutes: 18,
      distanceKm: 1.4,
      cctvCount: 42,
      safeStoreCount: 3,
      smartLightRatio: 95,
      message: '아빠 부엉이 AI 목소리랑 무사히 도착했어! 고마워 엄마 😊',
    });
  }),
];
