// 담당: A | 피그마: 01(남색 핀), 02(노란 핀)
// 핀 아이콘 + "어디야?" 글자 이미지. width로 크기 조절 (01: 187, 02: 136)
import { ASSETS } from '@/shared/assets';
import styles from './Logo.module.css';

export interface LogoProps {
  tone?: 'dark' | 'yellow';
  width?: number;
}

// 피그마 01 기준 원본 크기
const BASE_W = 186.5;
const BASE_H = 97.76;

export function Logo({ tone = 'dark', width = BASE_W }: LogoProps) {
  const s = width / BASE_W;
  return (
    <div className={styles.logo} style={{ width, height: BASE_H * s }} role="img" aria-label="어디야">
      <img
        className={styles.pin}
        src={tone === 'dark' ? ASSETS.logoPinDark : ASSETS.logoPinYellow}
        alt=""
        style={{ top: 29.8 * s, width: 30.82 * s, height: 41.72 * s }}
      />
      <img
        className={styles.text}
        src={ASSETS.logoText}
        alt=""
        style={{ left: 35.24 * s, width: 151.27 * s, height: BASE_H * s }}
      />
    </div>
  );
}
