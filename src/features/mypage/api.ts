// 담당: C
// 내 정보·연락처·설정 API 함수
import { apiClient } from "@/shared/lib/apiClient";

export const getMe = () => apiClient<{ nickname: string }>("/api/me");
