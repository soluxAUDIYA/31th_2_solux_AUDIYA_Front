// 담당: A
// 제목 + 설명. 기본은 가운데 정렬 (03 "가입 및 안심 본인인증", 06-1 "로그인하기" 등)
//  - align="left": 19-A·19-B 보호자 화면처럼 왼쪽 정렬, eyebrow(제목 위 작은 글씨) 사용
//  - descriptionTone="sub2": 04 화면처럼 조금 밝은 설명 글씨(#8a99ad)
import type { ReactNode } from 'react';
import styles from './PageHeader.module.css';

export interface PageHeaderProps {
  title: ReactNode;
  description?: ReactNode;
  eyebrow?: ReactNode;
  eyebrowTone?: 'danger' | 'safe';
  align?: 'center' | 'left';
  descriptionTone?: 'sub' | 'sub2';
}

export function PageHeader({
  title,
  description,
  eyebrow,
  eyebrowTone = 'danger',
  align = 'center',
  descriptionTone = 'sub',
}: PageHeaderProps) {
  return (
    <header className={[styles.header, styles[align]].join(' ')}>
      {eyebrow && <p className={[styles.eyebrow, styles[eyebrowTone]].join(' ')}>{eyebrow}</p>}
      <h1 className={styles.title}>{title}</h1>
      {description && (
        <p className={[styles.description, descriptionTone === 'sub2' && styles.sub2].filter(Boolean).join(' ')}>
          {description}
        </p>
      )}
    </header>
  );
}
