// 담당: A | 피그마: 19-A·19-B 작은 지도
// 지금은 피그마에서 내보낸 정지 이미지입니다. B의 MiniMap(shared/map)이 완성되면 교체하세요.
import styles from './StaticMapCard.module.css';

export interface StaticMapCardProps {
  src: string;
  alt: string;
}

export function StaticMapCard({ src, alt }: StaticMapCardProps) {
  return <img className={styles.map} src={src} alt={alt} />;
}
