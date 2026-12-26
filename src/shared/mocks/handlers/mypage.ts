// 담당: C
// 응답 형식은 백엔드 API 명세
import { http, HttpResponse } from "msw";

let aiNames: Record<string, string> = {}; // 새로고침하면 초기화됨

export const mypageHandlers = [
  http.get("/api/me", () => HttpResponse.json({ nickname: "정워닝" })),
  http.get("/api/ai-names", () => HttpResponse.json(aiNames)),
  http.put("/api/ai-names", async ({ request }) => {
    aiNames = (await request.json()) as Record<string, string>;
    return HttpResponse.json(aiNames);
  }),
];
