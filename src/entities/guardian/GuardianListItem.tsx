// 담당: A | 피그마: 04-1 (보호자 이름 + 오른쪽 화살표)
import { ASSETS } from '@/shared/assets';
import type { Guardian } from './types';
import styles from './GuardianListItem.module.css';

export interface GuardianListItemProps {
  guardian: Pick<Guardian, 'name' | 'relation'>;
  onClick?: () => void;
}

export function GuardianListItem({ guardian, onClick }: GuardianListItemProps) {
  const label = guardian.relation ? `${guardian.relation} (${guardian.name})` : guardian.name;
  return (
    <button type="button" className={styles.item} onClick={onClick}>
      <span className={styles.name}>{label}</span>
      <img className={styles.chevron} src={ASSETS.iconChevron} alt="" width={24} height={24} />
    </button>
  );
}
