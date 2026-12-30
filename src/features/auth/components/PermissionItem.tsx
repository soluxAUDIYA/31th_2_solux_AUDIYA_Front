// 담당: A | 피그마: 02
// 권한 안내 카드: 아이콘 + 제목 (필수) + 설명
import styles from './PermissionItem.module.css';

export interface PermissionItemProps {
  icon: string;
  iconSize: { width: number; height: number };
  title: string;
  required?: boolean;
  description: string;
}

export function PermissionItem({ icon, iconSize, title, required = true, description }: PermissionItemProps) {
  return (
    <li className={styles.card}>
      <span className={styles.iconSlot}>
        <img src={icon} alt="" width={iconSize.width} height={iconSize.height} />
      </span>
      <div>
        <p className={styles.title}>
          {title}
          {required && <span className={styles.required}> (필수)</span>}
        </p>
        <p className={styles.description}>{description}</p>
      </div>
    </li>
  );
}
