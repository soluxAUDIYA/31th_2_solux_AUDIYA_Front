// 담당: A | 피그마: 19-A 노란 주소 바 + 복사
import { useState } from 'react';
import { ASSETS } from '@/shared/assets';
import styles from './AddressCopyBar.module.css';

export interface AddressCopyBarProps {
  address: string;
}

export function AddressCopyBar({ address }: AddressCopyBarProps) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* 복사 권한이 없으면 무시 */
    }
  };

  return (
    <div className={styles.bar}>
      <span className={styles.pin} aria-hidden>
        <img src={ASSETS.addressPin} alt="" width={15} height={18} />
        <img className={styles.dot} src={ASSETS.addressPinDot} alt="" width={5} height={5} />
      </span>
      <span className={styles.address}>{address}</span>
      <button type="button" className={styles.copy} onClick={copy}>
        {copied ? '복사됨' : '복사'}
      </button>
    </div>
  );
}
