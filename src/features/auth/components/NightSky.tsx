// 담당: A | 피그마: 05 회원가입 완료 배경 (달 + 구름)
// 화면 전체에 깔리는 장식. 위치는 피그마 402×874 프레임 기준 비율입니다.
import { ASSETS } from '@/shared/assets';
import styles from './NightSky.module.css';

export function NightSky() {
  return (
    <div className={styles.sky} aria-hidden>
      <img className={`${styles.cloud} ${styles.c1}`} src={ASSETS.cloud1} alt="" />
      <img className={`${styles.cloud} ${styles.c2}`} src={ASSETS.cloud2} alt="" />
      <img className={`${styles.cloud} ${styles.c3}`} src={ASSETS.cloud3} alt="" />
      <img className={`${styles.cloud} ${styles.c4}`} src={ASSETS.cloud4} alt="" />
      <img className={styles.moon} src={ASSETS.moon} alt="" width={74} height={74} />
    </div>
  );
}
