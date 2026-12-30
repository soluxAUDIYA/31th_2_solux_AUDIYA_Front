// 담당: A
// 안전 문구 검사. 문구는 피그마 04 오류 박스 기준.
import type { SafetyPhrases } from './types';

export const PHRASE_MESSAGES = {
  tooShort: '문구는 3자 이상 입력해 주세요.',
  tooSimilar: '두 문구가 너무 비슷합니다. 서로 구분되는 문구로 설정해 주세요.',
} as const;

const MIN_LENGTH = 3;

const normalize = (v: string) => v.replace(/[\s.,!?~'"]/g, '').toLowerCase();

function editDistance(a: string, b: string) {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array<number>(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
  }
  return dp[a.length][b.length];
}

/** 같은 말이거나, 한쪽이 다른 쪽을 포함하거나, 글자가 거의 같으면 비슷하다고 봅니다. */
export function arePhrasesSimilar(a: string, b: string) {
  const x = normalize(a);
  const y = normalize(b);
  if (!x || !y) return false;
  if (x === y || x.includes(y) || y.includes(x)) return true;
  const longer = Math.max(x.length, y.length);
  return 1 - editDistance(x, y) / longer >= 0.6;
}

export interface SafetyPhraseErrors {
  danger?: string;
  safe?: string;
}

export function validateSafetyPhrases({ danger, safe }: SafetyPhrases): SafetyPhraseErrors {
  const errors: SafetyPhraseErrors = {};
  if (danger.trim().length < MIN_LENGTH) errors.danger = PHRASE_MESSAGES.tooShort;
  if (safe.trim().length < MIN_LENGTH) errors.safe = PHRASE_MESSAGES.tooShort;
  if (!errors.danger && !errors.safe && arePhrasesSimilar(danger, safe)) {
    errors.safe = PHRASE_MESSAGES.tooSimilar;
  }
  return errors;
}

export const isSafetyPhrasesValid = (v: SafetyPhrases) => Object.keys(validateSafetyPhrases(v)).length === 0;
