import React from 'react';
import styles from './Icon.module.scss';

// Описать размеры иконок
export type IconSize = 'sm' | 'md' | 'lg';

// Описать пропсы иконки
interface IconProps {
  children: React.ReactNode;
  size?: IconSize;
  color?: string;
  className?: string;
}

/**
 * Отрисовать иконку с заданным размером и цветом.
 */
const Icon: React.FC<IconProps> = ({ children, size = 'md', color, className }) => {
  // Собрать классы компонента
  const classNames = [
    styles.icon,
    styles[`icon--${size}`],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={classNames} style={color ? { color } : undefined}>
      {children}
    </span>
  );
};

export default Icon;