import React from 'react';
import { useTheme } from '../../hooks/useTheme';
import '../../styles/components/common/_theme-toggle.scss';

/**
 * Отрисовать кнопку переключения темы.
 */
const ThemeToggle = (): React.JSX.Element => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      className="theme-toggle"
      onClick={toggleTheme}
      type="button"
      aria-label={theme === 'light' ? 'Переключить на тёмную тему' : 'Переключить на светлую тему'}
    >
      <span className="theme-toggle__icon" role="img" aria-hidden="true">
        {theme === 'light' ? '🌙' : '☀️'}
      </span>
      <span className="theme-toggle__label">
        {theme === 'light' ? 'Dark' : 'Light'}
      </span>
    </button>
  );
};

export default ThemeToggle;