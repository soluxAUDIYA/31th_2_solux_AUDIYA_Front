// 담당: C
// 내 정보·연락처·설정 API 함수
import type { PersonaId } from "@/entities/persona";
import { apiClient } from "@/shared/lib/apiClient";

export type AiNames = Partial<Record<PersonaId, string>>;

export const getMe = () => apiClient<{ nickname: string }>("/api/me");

export const getAiNames = () => apiClient<AiNames>("/api/ai-names");

export const saveAiNames = (names: AiNames) =>
  apiClient<AiNames>("/api/ai-names", {
    method: "PUT",
    body: JSON.stringify(names),
  });
