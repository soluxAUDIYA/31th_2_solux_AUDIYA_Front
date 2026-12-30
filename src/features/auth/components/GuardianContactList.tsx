// 담당: A | 피그마: 04-1 비상연락처 설정
// 등록한 보호자 목록 + 점선 "추가하기" 버튼 (최대 3명)
import { GuardianListItem, MAX_GUARDIANS, type VerifiedGuardian } from '@/entities/guardian';
import { ASSETS } from '@/shared/assets';
import styles from './GuardianContactList.module.css';

export interface GuardianContactListProps {
  guardians: VerifiedGuardian[];
  onAdd: () => void;
  onSelect: (index: number) => void;
}

export function GuardianContactList({ guardians, onAdd, onSelect }: GuardianContactListProps) {
  return (
    <section className={styles.section} aria-labelledby="guardian-list-title">
      <h2 id="guardian-list-title" className={styles.title}>
        보호자 비상 연락처 (최대 {MAX_GUARDIANS}명)
      </h2>
      <p className={styles.subLabel}>보호자 이름</p>
      <ul className={styles.list}>
        {guardians.map((g, i) => (
          <li key={g.phone}>
            <GuardianListItem guardian={g} onClick={() => onSelect(i)} />
          </li>
        ))}
      </ul>
      {guardians.length < MAX_GUARDIANS && (
        <button type="button" className={styles.add} onClick={onAdd}>
          <img src={ASSETS.iconPlus} alt="" width={14} height={14} />
          추가하기
        </button>
      )}
    </section>
  );
}
