// 담당: C
// 응답 형식은 백엔드 API 명세 후
import { http, HttpResponse } from "msw";

export const callHandlers = [
  http.post("/api/sos", () => HttpResponse.json({ status: "sent" })),
  http.get("/api/safety-phrases", () =>
    HttpResponse.json({ danger: "햄버거", safe: "비가 오네" }),
  ),
  http.post("/api/arrival", () => HttpResponse.json({ status: "sent" })),
];
