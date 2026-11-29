import Link from 'next/link';
import styles from './styles.module.css';
import React from 'react';

type TextProps = {
  text: string;
  isLink?: undefined;
  href?: undefined;
  period?: undefined;
  employmentStatus?: undefined;
  position?: undefined;
  children?: React.ReactNode;
};

type LinkProps = {
  text: string;
  isLink: true;
  href: string;
  period?: string;
  employmentStatus?: 'フルタイム' | 'パートタイム' | 'インターン';
  // 職歴以外（コミュニティなど）での肩書き。employmentStatus と同じ見た目で表示する
  position?: string;
  children?: React.ReactNode;
};

type Props = TextProps | LinkProps;

const ListItem = ({ text, isLink, href, period, employmentStatus, position, children }: Props) => {
  if (isLink) {
    return (
      <li>
        <Link href={href} rel="noreferrer noopener" target="_blank">
          {text}
        </Link>
        {typeof employmentStatus === 'string' && (
          <span className={styles.label}>{employmentStatus}</span>
        )}
        {typeof position === 'string' && <span className={styles.label}>{position}</span>}
        {typeof period === 'string' && <span className={styles.period}>{period}</span>}
        {children !== undefined && children}
      </li>
    );
  }

  return (
    <li>
      {text}
      {children !== undefined && children}
    </li>
  );
};

export { ListItem };
