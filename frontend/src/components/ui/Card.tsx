import React from 'react';
import styles from './Card.module.scss';

// Описать пропсы карточки
interface CardProps {
  children: React.ReactNode;
  hoverable?: boolean;
  clickable?: boolean;
  onClick?: () => void;
  className?: string;
}

/**
 * Отрисовать универсальную карточку.
 */
const Card: React.FC<CardProps> = ({
  children,
  hoverable = false,
  clickable = false,
  onClick,
  className,
}) => {
  // Собрать классы компонента
  const classNames = [
    styles.card,
    hoverable && styles['card--hoverable'],
    clickable && styles['card--clickable'],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={classNames}
      onClick={clickable ? onClick : undefined}
      role={clickable ? 'button' : undefined}
      tabIndex={clickable ? 0 : undefined}
      onKeyDown={clickable ? (e) => e.key === 'Enter' && onClick?.() : undefined}
    >
      {children}
    </div>
  );
};

export default Card;