import React from 'react';
import styles from '../../styles/components/common/ConfirmationModal.module.css';

// Описать пропсы для модального окна подтверждения
interface ConfirmationModalProps {
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
    onCancel: () => void;
    confirmText?: string;
    cancelText?: string;
    confirmDisabled?: boolean;
}

/**
 * Отрисовать модальное окно для подтверждения действий.
 */
const ConfirmationModal = ({
    isOpen,
    title,
    message,
    onConfirm,
    onCancel,
    confirmText = 'Delete',
    cancelText = 'Cancel',
    confirmDisabled = false
}: ConfirmationModalProps): React.JSX.Element | null => {

    // Не рендерить компонент, если окно закрыто
    if (!isOpen) return null;

    return (
        <div className={styles.modalOverlay}>
            <div className={styles.modalContent}>
                <h3>{title}</h3>
                <p>{message}</p>
                <div className={styles.modalButtons}>
                    <button className={styles.cancelBtn} onClick={onCancel}>
                        {cancelText}
                    </button>
                    <button
                        className={`${styles.confirmBtn} ${confirmDisabled ? styles.disabled : ''}`}
                        onClick={onConfirm}
                        disabled={confirmDisabled}
                    >
                        {confirmText}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ConfirmationModal;