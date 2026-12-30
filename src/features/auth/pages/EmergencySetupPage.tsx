// 담당: A | 피그마: 04-1 비상연락처 설정 + 04-2 안전확인 문구 설정
// 보호자(최대 3명, 인증 완료된 사람만) + 목소리로 부르는 비밀문구 2개
// "추가하기" → 04-1 보호자 인증 화면, 저장 후 다시 이 화면으로
// "설정 완료" → 저장 API → 05 회원가입 완료
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/app/routes';
import { SafetyPhraseFields, isSafetyPhrasesValid, type SafetyPhrases } from '@/entities/safety';
import { MESSAGES } from '@/shared/lib/validators';
import { Button, PageHeader } from '@/shared/ui';
import { authApi } from '../api';
import { AuthScreen, GuardianContactList } from '../components';
import { useRequireStep, useSignUpFlow } from '../hooks';
import styles from './EmergencySetupPage.module.css';

export function EmergencySetupPage() {
  const navigate = useNavigate();
  const { draft, update } = useSignUpFlow();
  useRequireStep(!!draft.signedUp, ROUTES.AccountCreatePage);

  const guardians = draft.guardians ?? [];
  const [phrases, setPhrases] = useState<SafetyPhrases>(draft.phrases ?? { danger: '', safe: '' });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string>();
  const [loading, setLoading] = useState(false);

  const changePhrases = (next: SafetyPhrases) => {
    setPhrases(next);
    update({ phrases: next }); // 보호자 추가 화면에 다녀와도 입력값 유지
  };

  const canSubmit = guardians.length > 0 && isSafetyPhrasesValid(phrases);

  const handleSubmit = async () => {
    setSubmitted(true);
    if (guardians.length === 0) {
      setError('보호자를 1명 이상 등록해 주세요.');
      return;
    }
    if (!canSubmit || loading) return;
    setLoading(true);
    setError(undefined);
    try {
      await authApi.saveEmergencySetup({
        guardians: guardians.map((g, i) => ({ ...g, priority: i + 1 })),
        phrases: { danger: phrases.danger.trim(), safe: phrases.safe.trim() },
      });
      navigate(ROUTES.OnboardingCompletePage);
    } catch {
      setError(MESSAGES.network);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthScreen
      step={{ prev: true, next: 'muted' }}
      onSubmit={handleSubmit}
      footer={
        <>
          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}
          <Button type="submit" disabled={loading}>
            설정 완료
          </Button>
        </>
      }
    >
      <div className={styles.header}>
        <PageHeader
          title="비상연락처 및 안전 암호 설정"
          descriptionTone="sub2"
          description={'위험 상황 전조 감지 시 자동으로 긴급 호출할 보호자 연락처와,\nAI 통화 중 사용할 나만의 암호를 입력해 주세요.'}
        />
      </div>

      <div className={styles.contacts}>
        <GuardianContactList
          guardians={guardians}
          onAdd={() => navigate(ROUTES.GuardianVerifyPage)}
          onSelect={(i) => navigate(`${ROUTES.GuardianVerifyPage}?edit=${i}`)}
        />
      </div>

      <section className={styles.phrases} aria-labelledby="phrase-title">
        <h2 id="phrase-title" className={styles.sectionTitle}>
          목소리로 부르는 비밀문구
        </h2>
        <SafetyPhraseFields value={phrases} onChange={changePhrases} showErrors={submitted} />
      </section>
    </AuthScreen>
  );
}
