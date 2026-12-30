// 담당: A | 피그마: 04-1 비상연락처 설정(추가하기 클릭 시)
// 보호자 이름·전화번호 → 보호자 휴대폰으로 인증번호 발송 → 사용자 앱에서 입력 → "보호자 인증 완료"
// ?edit=0 처럼 들어오면 그 보호자를 수정합니다.
import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ROUTES } from '@/app/routes';
import { GuardianVerifyForm, type VerifiedGuardian } from '@/entities/guardian';
import { Button, BackHeader } from '@/shared/ui';
import { AuthScreen } from '../components';
import { useSignUpFlow } from '../hooks';
import styles from './GuardianVerifyPage.module.css';

export function GuardianVerifyPage() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { draft, update } = useSignUpFlow();

  const guardians = draft.guardians ?? [];
  const editIndex = params.get('edit') === null ? -1 : Number(params.get('edit'));
  const editing = editIndex >= 0 ? guardians[editIndex] : undefined;

  const [result, setResult] = useState<VerifiedGuardian | null>(null);

  const blockedPhones = [
    ...(draft.phone ? [draft.phone] : []),
    ...guardians.filter((_, i) => i !== editIndex).map((g) => g.phone),
  ];

  const goBack = () => navigate(ROUTES.EmergencySetupPage, { replace: true });

  const handleDone = () => {
    if (!result) return;
    const next = [...guardians];
    if (editing) next[editIndex] = result;
    else next.push(result);
    update({ guardians: next });
    goBack();
  };

  const handleRemove = () => {
    update({ guardians: guardians.filter((_, i) => i !== editIndex) });
    goBack();
  };

  return (
    <AuthScreen
      footer={
        <div className={styles.footer}>
          {editing && (
            <button type="button" className={styles.remove} onClick={handleRemove}>
              이 보호자 삭제하기
            </button>
          )}
          <Button onClick={handleDone} disabled={!result}>
            보호자 인증 완료
          </Button>
        </div>
      }
    >
      <BackHeader title="비상 연락처 설정 및 보호자 인증" onBack={goBack} />
      <div className={styles.form}>
        <GuardianVerifyForm
          initialName={editing?.name}
          initialPhone={editing?.phone}
          onChange={setResult}
          blockedPhones={blockedPhones}
        />
      </div>
    </AuthScreen>
  );
}
