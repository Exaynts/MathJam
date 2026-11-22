import React, { useState } from 'react';
import api from '../../services/api';
import styles from '../../styles/components/common/StarRating.module.css';

// Описать пропсы для компонента рейтинга
interface StarRatingProps {
    courseId: number;
    initialRating?: number | null;
    readonly?: boolean;
    onRatingChange?: (data: { userRating: number; avgRating: number }) => void;
}

/**
 * Отрисовать интерактивный рейтинг в виде звезд.
 */
const StarRating = ({
    courseId,
    initialRating,
    readonly = false,
    onRatingChange
}: StarRatingProps): React.JSX.Element => {
    const [hoverRating, setHoverRating] = useState<number>(0);
    const [currentRating, setCurrentRating] = useState<number>(initialRating || 0);
    const [loading, setLoading] = useState<boolean>(false);

    /**
     * Отправить оценку на сервер.
     */
    const handleRate = async (rating: number): Promise<void> => {
        if (readonly || loading) return;

        setLoading(true);
        try {
            const response = await api.post<{ course_rating: number }>(`/courses/${courseId}/rate/`, { rating });
            const newAvg = response.data.course_rating;

            setCurrentRating(rating);

            // Вызвать колбэк, если он был передан
            if (onRatingChange) {
                onRatingChange({ userRating: rating, avgRating: newAvg });
            }
        } catch (err: any) {
            console.error(err);
            alert(err.response?.data?.error || 'Не удалось поставить оценку');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.starRating}>
            {[1, 2, 3, 4, 5].map(star => (
                <span
                    key={star}
                    className={`${styles.star} ${(hoverRating || currentRating) >= star ? styles.filled : ''}`}
                    onMouseEnter={() => !readonly && setHoverRating(star)}
                    onMouseLeave={() => !readonly && setHoverRating(0)}
                    onClick={() => !readonly && handleRate(star)}
                    style={{ cursor: readonly ? 'default' : 'pointer' }}
                >
                    ★
                </span>
            ))}
            {loading && <span className={styles.loading}>...</span>}
        </div>
    );
};

export default StarRating;