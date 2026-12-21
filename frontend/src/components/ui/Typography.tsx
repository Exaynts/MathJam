import React from 'react';
import styles from './Typography.module.scss';

// Описать варианты типографики
export type TypographyVariant = 'h1' | 'h2' | 'h3' | 'body' | 'caption' | 'label';

// Описать пропсы типографики
interface TypographyProps {
  variant?: TypographyVariant;
  children: React.ReactNode;
  className?: string;
}

/**
 * Отрисовать текстовый элемент с заданным стилем.
 */
const Typography: React.FC<TypographyProps> = ({ variant = 'body', children, className }) => {
  // Собрать классы компонента
  const classNames = [
    styles.typography,
    styles[`typography--${variant}`],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  // Определить HTML-тег
  const Tag = variant.startsWith('h') ? variant : 'p';

  return <Tag className={classNames}>{children}</Tag>;
};

export default Typography;