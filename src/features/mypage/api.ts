// 담당: C
// 내 정보·연락처·설정 API 함수
import type { PersonaId } from "@/entities/persona";
import type { SafetyPhrases, Sensitivity } from "@/entities/safety";
import { apiClient } from "@/shared/lib/apiClient";

export type AiNames = Partial<Record<PersonaId, string>>;

export const getMe = () => apiClient<{ nickname: string }>("/api/me");

export const getAiNames = () => apiClient<AiNames>("/api/ai-names");

export const saveAiNames = (names: AiNames) =>
  apiClient<AiNames>("/api/ai-names", {
    method: "PUT",
    body: JSON.stringify(names),
  });

export interface SafetySettings extends SafetyPhrases {
  soundLevel: Sensitivity;
  routeLevel: Sensitivity;
}

export const getSafetySettings = () =>
  apiClient<SafetySettings>("/api/safety-phrases");

export const saveSafetySettings = (settings: SafetySettings) =>
  apiClient<SafetySettings>("/api/safety-phrases", {
    method: "PUT",
    body: JSON.stringify(settings),
  });

export interface Contact {
  id: string;
  name: string;
  phone: string;
  sms: boolean;
}

export const getContacts = () => apiClient<Contact[]>("/api/contacts");

export const saveContacts = (contacts: Contact[]) =>
  apiClient<Contact[]>("/api/contacts", {
    method: "PUT",
    body: JSON.stringify(contacts),
  });

export const sendContactCode = (phone: string) =>
  apiClient<{ status: string }>("/api/contacts/code", {
    method: "POST",
    body: JSON.stringify({ phone }),
  });

export const checkContactCode = (phone: string, code: string) =>
  apiClient<{ verified: boolean }>("/api/contacts/verify", {
    method: "POST",
    body: JSON.stringify({ phone, code }),
  });
