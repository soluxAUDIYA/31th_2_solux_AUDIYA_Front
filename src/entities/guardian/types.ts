// 담당: A
export interface Guardian {
  id: string;
  name: string;          // 보호자 이름(실명)
  relation?: string;     // 관계/별명 (엄마, 아빠 …) — 화면에서 따로 입력받지 않으면 비워 둠
  phone: string;         // 숫자만 (01092893821)
  priority: number;      // 1~3, 목록 순서
  verified: boolean;     // 04-1 보호자 인증 완료 여부
  smsEnabled: boolean;   // 15 위치 URL 포함 긴급 SMS 전송
}

/** 보호자 인증 폼에서 나오는 값 */
export interface VerifiedGuardian {
  name: string;
  phone: string;
}

export const MAX_GUARDIANS = 3;
