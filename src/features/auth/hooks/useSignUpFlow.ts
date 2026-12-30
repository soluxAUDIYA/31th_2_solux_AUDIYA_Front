// 담당: A
// 회원가입(02~05) 단계 사이에 입력값을 유지합니다.
// 페이지가 바뀌어도 남도록 sessionStorage에 저장하고, 가입이 끝나면(05) clear()를 호출합니다.
import { useCallback, useState } from 'react';
import type { VerifiedGuardian } from '@/entities/guardian';
import type { SafetyPhrases } from '@/entities/safety';

export interface SignUpDraft {
  permissionsAgreed?: boolean;
  name?: string;
  phone?: string;
  phoneVerified?: boolean;
  nickname?: string;
  signedUp?: boolean;
  guardians?: VerifiedGuardian[];
  phrases?: SafetyPhrases;
}

const KEY = 'audiya.signUpDraft';

function read(): SignUpDraft {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? '{}') as SignUpDraft;
  } catch {
    return {};
  }
}

function write(draft: SignUpDraft) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(draft));
  } catch {
    /* 저장 실패해도 화면은 동작 */
  }
}

export function useSignUpFlow() {
  const [draft, setDraft] = useState<SignUpDraft>(read);

  const update = useCallback((patch: Partial<SignUpDraft>) => {
    setDraft((prev) => {
      const next = { ...prev, ...patch };
      write(next);
      return next;
    });
  }, []);

  const clear = useCallback(() => {
    try {
      sessionStorage.removeItem(KEY);
    } catch {
      /* noop */
    }
    setDraft({});
  }, []);

  return { draft, update, clear };
}
