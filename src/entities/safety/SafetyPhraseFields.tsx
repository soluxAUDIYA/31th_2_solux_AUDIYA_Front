// 담당: A | 피그마: 04-2 안전확인 문구 설정, 16 안전설정 관리(C)
// "비상 메시지 발송 문구"(빨강)와 "안전 확인 문구"(초록) 두 칸.
//  - 비어 있으면 연필 아이콘만 있는 칸 → 누르면 펼쳐져 입력
//  - 입력하면 색 테두리 + 안내 문구, 오류가 있으면 안내 대신 오류 문구
//  - 둘 다 비어 있을 때 아래에 작성 팁 박스
//
// 사용 예)
//   const [phrases, setPhrases] = useState<SafetyPhrases>({ danger: '', safe: '' });
//   <SafetyPhraseFields value={phrases} onChange={setPhrases} showErrors={submitted} />
//   제출 가능 여부: isSafetyPhrasesValid(phrases)
import { useRef, useState } from 'react';
import { ASSETS } from '@/shared/assets';
import type { SafetyPhrases } from './types';
import { validateSafetyPhrases } from './validate';
import styles from './SafetyPhraseFields.module.css';

type Kind = keyof SafetyPhrases;

const META: Record<Kind, { title: string; icon: string; helper: string; placeholder: string }> = {
  danger: {
    title: '비상 메시지 발송 문구',
    icon: ASSETS.iconBell,
    helper: 'AI 통화가 진행 중일 때, 위 키워드를 말하면\n위험 상황으로 인식합니다.',
    placeholder: '예: 토마토',
  },
  safe: {
    title: '안전 확인 문구',
    icon: ASSETS.iconShield,
    helper: '해당 문구로 응답시 귀가를 재개합니다.',
    placeholder: '예: 비가 오네',
  },
};

export interface SafetyPhraseFieldsProps {
  value: SafetyPhrases;
  onChange: (value: SafetyPhrases) => void;
  /** true면 손대지 않은 칸의 오류도 보여 줌 (제출 시도 후) */
  showErrors?: boolean;
  /** 작성 팁 박스. 기본: 두 칸이 모두 비어 있을 때만 */
  showTips?: boolean;
  maxLength?: number;
}

export function SafetyPhraseFields({
  value,
  onChange,
  showErrors = false,
  showTips,
  maxLength = 20,
}: SafetyPhraseFieldsProps) {
  const [touched, setTouched] = useState<Record<Kind, boolean>>({ danger: false, safe: false });
  const [editing, setEditing] = useState<Record<Kind, boolean>>({ danger: false, safe: false });
  const inputs = { danger: useRef<HTMLInputElement>(null), safe: useRef<HTMLInputElement>(null) };

  const errors = validateSafetyPhrases(value);
  const tipsVisible = showTips ?? (!value.danger && !value.safe);

  const open = (kind: Kind) => {
    setEditing((e) => ({ ...e, [kind]: true }));
    setTimeout(() => inputs[kind].current?.focus(), 0);
  };

  const renderCard = (kind: Kind) => {
    const meta = META[kind];
    const text = value[kind];
    const expanded = editing[kind] || text !== '';
    const error = (touched[kind] || showErrors) && expanded ? errors[kind] : undefined;
    const inputId = `safety-phrase-${kind}`;

    return (
      <div className={styles.group} key={kind}>
        <label htmlFor={inputId} className={`${styles.heading} ${styles[kind]}`}>
          <img src={meta.icon} alt="" width={23} height={23} />
          {meta.title}
        </label>

        {!expanded ? (
          <>
            <button
              type="button"
              className={`${styles.collapsed} ${showErrors && errors[kind] ? styles.collapsedError : ''}`}
              onClick={() => open(kind)}
              aria-label={`${meta.title} 입력하기`}
            >
              <img src={ASSETS.iconPencil} alt="" width={16} height={16} />
            </button>
            {showErrors && errors[kind] && (
              <p className={`${styles.helper} ${styles.helperError}`} role="alert">
                {errors[kind]}
              </p>
            )}
          </>
        ) : (
          <div className={`${styles.card} ${styles[`${kind}Card`]} ${error ? styles.cardError : ''}`}>
            <div className={styles.inputBox}>
              <input
                id={inputId}
                ref={inputs[kind]}
                className={styles.input}
                value={text}
                maxLength={maxLength}
                placeholder={meta.placeholder}
                autoComplete="off"
                onChange={(e) => onChange({ ...value, [kind]: e.target.value })}
                onBlur={() => {
                  setTouched((t) => ({ ...t, [kind]: true }));
                  if (!text) setEditing((ed) => ({ ...ed, [kind]: false }));
                }}
                aria-invalid={!!error}
              />
              <img src={ASSETS.iconPencilActive} alt="" width={14} height={14} />
            </div>
            <p className={`${styles.helper} ${error ? styles.helperError : styles[`${kind}Text`]}`} role={error ? 'alert' : undefined}>
              {error ?? meta.helper}
            </p>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className={styles.root}>
      {renderCard('danger')}
      {renderCard('safe')}

      {tipsVisible && (
        <div className={styles.tips}>
          <img className={styles.info} src={ASSETS.iconInfo} alt="" width={16} height={16} />
          <ul>
            <li>
              <img src={ASSETS.iconCheckSmall} alt="" width={12} height={12} />
              <span>
                너무 <b>흔한 말</b>은 피해주세요. (예: 네, 응, 알겠어)
              </span>
            </li>
            <li>
              <img src={ASSETS.iconCheckSmall} alt="" width={12} height={12} />
              <span>
                두 문구는 <b>발음이 비슷하지 않게</b>, 서로 다른 표현으로 설정해요.
              </span>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
