// 담당: C
// 응답 형식은 백엔드 API 명세에 맞춰 작성하세요.
import { http, HttpResponse, type JsonBodyType } from "msw";

// 새로고침하면 초기화됨
let aiNames: JsonBodyType = {};
let contacts: JsonBodyType = [
  { id: "1", name: "엄마", phone: "01000000000", sms: true },
];

export const mypageHandlers = [
  http.get("/api/me", () => HttpResponse.json({ nickname: "정워닝" })),
  http.get("/api/ai-names", () => HttpResponse.json(aiNames)),
  http.put("/api/ai-names", async ({ request }) => {
    aiNames = await request.json();
    return HttpResponse.json(aiNames);
  }),
  http.get("/api/contacts", () => HttpResponse.json(contacts)),
  http.put("/api/contacts", async ({ request }) => {
    contacts = await request.json();
    return HttpResponse.json(contacts);
  }),
  http.post("/api/contacts/code", () => HttpResponse.json({ status: "sent" })),
  http.post("/api/contacts/verify", async ({ request }) => {
    const { code } = (await request.json()) as { code: string };
    return HttpResponse.json({ verified: code === "123456" }); // 테스트용 인증번호
  }),
];
