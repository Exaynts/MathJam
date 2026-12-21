import React from 'react';
import styles from './Button.module.scss';

// Описать варианты кнопок
export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';

// Описать размеры кнопок
export type ButtonSize = 'sm' | 'md' | 'lg';

// Описать пропсы кнопки
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  children: React.ReactNode;
}

/**
 * Отрисовать универсальную кнопку с вариантами и состояниями.
 */
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', loading = false, children, disabled, className, ...props }, ref) => {
    // Собрать классы компонента
    const classNames = [
      styles.button,
      styles[`button--${variant}`],
      styles[`button--${size}`],
      loading && styles['button--loading'],
      disabled && styles['button--disabled'],
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <button
        ref={ref}
        className={classNames}
        disabled={disabled || loading}
        {...props}
      >
        {loading && <span className={styles.spinner}></span>}
        <span className={styles.content}>{children}</span>
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;