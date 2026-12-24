// 담당: C
// SOS 요청·귀가 완료 API 함수
import type { SafetyPhrases } from "@/entities/safety";
import { apiClient } from "@/shared/lib/apiClient";

export const requestSos = () =>
  apiClient<{ status: string }>("/api/sos", { method: "POST" });

export const getSafetyPhrases = () =>
  apiClient<SafetyPhrases>("/api/safety-phrases");

export const notifyArrival = () =>
  apiClient<{ status: string }>("/api/arrival", { method: "POST" });
