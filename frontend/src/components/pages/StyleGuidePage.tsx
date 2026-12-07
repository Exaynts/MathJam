// Открывается по адресу: http://localhost:3000/style-guide
import React, { useState } from 'react';
import '../../styles/pages/StyleGuidePage.scss';

/**
 * Отрисовать демо-страницу со всеми компонентами UI-кита.
 */
const StyleGuidePage = (): React.JSX.Element => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Открыть модальное окно
  const openModal = () => {
    setIsModalOpen(true);
  };

  // Закрыть модальное окно
  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="style-guide">
      <header className="style-guide__header">
        <h1 className="style-guide__title">MathJam UI-Kit</h1>
        <p className="style-guide__subtitle">Демонстрация всех компонентов дизайн-системы</p>
      </header>

      {/* Секция: Цвета */}
      <section className="style-guide__section">
        <h2 className="style-guide__section-title">🎨 Цвета</h2>
        <div className="style-guide__swatches">
          <div className="style-guide__swatch" style={{ background: 'var(--color-brand)' }}>
            brand
          </div>
          <div className="style-guide__swatch" style={{ background: 'var(--color-brand-hover)' }}>
            brand-hover
          </div>
          <div className="style-guide__swatch" style={{ background: 'var(--color-brand-light)' }}>
            brand-light
          </div>
          <div className="style-guide__swatch" style={{ background: 'var(--color-text)' }}>
            text
          </div>
          <div className="style-guide__swatch" style={{ background: 'var(--color-bg)' }}>
            bg
          </div>
          <div className="style-guide__swatch" style={{ background: 'var(--color-border)' }}>
            border
          </div>
          <div className="style-guide__swatch" style={{ background: 'var(--color-success)' }}>
            success
          </div>
          <div className="style-guide__swatch" style={{ background: 'var(--color-warning)' }}>
            warning
          </div>
          <div className="style-guide__swatch" style={{ background: 'var(--color-error)' }}>
            error
          </div>
        </div>
      </section>

      {/* Секция: Кнопки */}
      <section className="style-guide__section">
        <h2 className="style-guide__section-title">🔘 Кнопки</h2>
        <div className="style-guide__row">
          <button className="btn btn--primary">Primary</button>
          <button className="btn btn--secondary">Secondary</button>
          <button className="btn btn--ghost">Ghost</button>
          <button className="btn btn--danger">Danger</button>
        </div>
        <div className="style-guide__row">
          <button className="btn btn--primary btn--sm">Small</button>
          <button className="btn btn--primary">Medium</button>
          <button className="btn btn--primary btn--lg">Large</button>
          <button className="btn btn--primary" disabled>
            Disabled
          </button>
          <button className="btn btn--primary btn--loading">Loading</button>
        </div>
      </section>

      {/* Секция: Поля ввода */}
      <section className="style-guide__section">
        <h2 className="style-guide__section-title">📝 Поля ввода</h2>
        <div className="style-guide__grid">
          <div className="field">
            <label className="field__label">Default</label>
            <input className="field__input" placeholder="Введите текст" />
            <span className="field__hint">Подсказка</span>
          </div>
          <div className="field field--error">
            <label className="field__label">Error</label>
            <input className="field__input" defaultValue="Неверно" />
            <span className="field__error">Проверьте формат</span>
          </div>
          <div className="field field--disabled">
            <label className="field__label">Disabled</label>
            <input className="field__input" defaultValue="Недоступно" disabled />
          </div>
        </div>
      </section>

      {/* Секция: Бейджи */}
      <section className="style-guide__section">
        <h2 className="style-guide__section-title">🏷️ Бейджи</h2>
        <div className="style-guide__row">
          <span className="badge badge--success">Success</span>
          <span className="badge badge--warning">Warning</span>
          <span className="badge badge--error">Error</span>
          <span className="badge badge--info">Info</span>
          <span className="badge badge--success badge--lg">Large</span>
        </div>
      </section>

      {/* Секция: Алерты */}
      <section className="style-guide__section">
        <h2 className="style-guide__section-title">🔔 Алерты</h2>
        <div className="style-guide__alerts">
          <div className="alert alert--success">
            <span className="alert__icon">✓</span>
            <div className="alert__content">
              <strong className="alert__title">Успех</strong>
              <p className="alert__text">Данные сохранены.</p>
            </div>
          </div>
          <div className="alert alert--error">
            <span className="alert__icon">✕</span>
            <div className="alert__content">
              <strong className="alert__title">Ошибка</strong>
              <p className="alert__text">Не удалось отправить.</p>
            </div>
          </div>
          <div className="alert alert--warning">
            <span className="alert__icon">⚠</span>
            <div className="alert__content">
              <strong className="alert__title">Внимание</strong>
              <p className="alert__text">Проверьте данные.</p>
            </div>
          </div>
          <div className="alert alert--info">
            <span className="alert__icon">ℹ</span>
            <div className="alert__content">
              <strong className="alert__title">Информация</strong>
              <p className="alert__text">Новое обновление доступно.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Секция: Карточки */}
      <section className="style-guide__section">
        <h2 className="style-guide__section-title">🃏 Карточки</h2>
        <div className="style-guide__grid">
          <article className="card">
            <img
              className="card__image"
              src="https://via.placeholder.com/400x300"
              alt="Пример карточки"
            />
            <div className="card__body">
              <h3 className="card__title">Название карточки</h3>
              <p className="card__text">Краткое описание карточки с основной информацией.</p>
              <div className="card__footer">
                <span className="card__price">2 490 ₽</span>
                <button className="btn btn--primary btn--sm">Купить</button>
              </div>
            </div>
          </article>
          <article className="card card--horizontal">
            <img
              className="card__image"
              src="https://via.placeholder.com/300x300"
              alt="Горизонтальная карточка"
            />
            <div className="card__body">
              <h3 className="card__title">Горизонтальная</h3>
              <p className="card__text">Карточка с горизонтальной раскладкой.</p>
            </div>
          </article>
        </div>
      </section>

      {/* Секция: Модальное окно */}
      <section className="style-guide__section">
        <h2 className="style-guide__section-title">🪟 Модальное окно</h2>
        <button className="btn btn--primary" onClick={openModal}>
          Открыть модалку
        </button>
      </section>

      {/* Модальное окно */}
      {isModalOpen && (
        <div className="modal modal--open">
          <div className="modal__backdrop" onClick={closeModal}></div>
          <div className="modal__content">
            <button className="modal__close" onClick={closeModal}>
              ✕
            </button>
            <h2>Заголовок модального окна</h2>
            <p>Содержимое модального окна. Здесь может быть форма, подтверждение действия или любая другая информация.</p>
            <div className="style-guide__row">
              <button className="btn btn--secondary" onClick={closeModal}>
                Отмена
              </button>
              <button className="btn btn--primary" onClick={closeModal}>
                Подтвердить
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StyleGuidePage;