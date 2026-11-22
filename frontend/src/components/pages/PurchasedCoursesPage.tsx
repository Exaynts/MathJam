import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import api from '../../services/api';
import styles from '../../styles/pages/PurchasedCoursesPage.module.css';

/**
 * Отрисовать страницу с купленными курсами.
 */
const PurchasedCoursesPage = (): React.JSX.Element => {
    const { isAuthenticated } = useAuth();
    const [purchasedCourses, setPurchasedCourses] = useState<any[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [movingId, setMovingId] = useState<number | null>(null);
    const [modalCourse, setModalCourse] = useState<{ id: number, name: string } | null>(null);

    useEffect(() => {
        if (isAuthenticated) {
            fetchPurchasedCourses();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isAuthenticated]);

    /**
     * Загрузить список купленных курсов.
     */
    const fetchPurchasedCourses = async (): Promise<void> => {
        setLoading(true);
        try {
            const response = await api.get<{ results: any[] }>('/courses/purchased_courses/');
            // Проверить вид ответа от бэкенда в консоли браузера
            console.log('Purchased courses raw response:', response.data);
            const data = response.data.results || response.data;
            // Проверить структуру первой записи
            console.log('First item structure:', data[0]);
            setPurchasedCourses(data);
            setError(null);
        } catch (err: any) {
            console.error(err);
            setError('Failed to load purchased courses');
        } finally {
            setLoading(false);
        }
    };

    /**
     * Переместить курс в корзину.
     */
    const handleMoveToRecycleBin = async (): Promise<void> => {
        if (!modalCourse) return;
        const courseId = modalCourse.id;
        setMovingId(courseId);
        try {
            await api.post(`/courses/${courseId}/move_to_recycle_bin/`);
            setPurchasedCourses(prev => prev.filter(item => item.course?.course_id !== courseId));
        } catch (err: any) {
            console.error(err);
            alert('Error moving course to recycle bin');
        } finally {
            setMovingId(null);
            setModalCourse(null);
        }
    };

    /**
     * Открыть модальное окно подтверждения.
     */
    const openModal = (courseId: number, courseName: string): void => {
        setModalCourse({ id: courseId, name: courseName });
    };

    /**
     * Закрыть модальное окно.
     */
    const closeModal = (): void => {
        setModalCourse(null);
    };

    /**
     * Получить ссылку на изображение курса из записи о покупке.
     */
    const getCourseImage = (item: any): string | null => {
        const course = item.course ?? item;
        const raw = course?.image || course?.image_url || course?.preview_image || null;
        if (!raw) return null;
        // Проверить относительный путь и дополнить адресом API, если нужно
        if (raw.startsWith('/')) {
            const base = api.defaults.baseURL || '';
            const origin = base.replace(/\/api\/?$/, '');
            return `${origin}${raw}`;
        }
        return raw;
    };

    if (!isAuthenticated) {
        return <div className={styles.message}>Please log in to view purchased courses.</div>;
    }

    if (loading) return <div className={styles.loading}>Loading...</div>;
    if (error) return <div className={styles.error}>{error}</div>;

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Purchased Courses</h1>
            {purchasedCourses.length === 0 ? (
                <p className={styles.empty}>You haven't purchased any courses yet.</p>
            ) : (
                <div className={styles.coursesGrid}>
                    {purchasedCourses.map((item) => {
                        // Проверить вложенный курс в записи о покупке
                        const course = item.course ?? item;
                        if (!course) return null;
                        const image = getCourseImage(item);
                        return (
                            <div key={course.course_id ?? item.id} className={styles.courseCard}>
                                <Link to={`/courses/${course.course_id}`} className={styles.cardLink}>
                                    <div className={styles.cardContent}>
                                        <div className={styles.cardInfo}>
                                            <h3 className={styles.courseName}>{course.name}</h3>
                                            <p className={styles.courseAuthor}>Author: {course.author}</p>
                                        </div>
                                        {image ? (
                                            <img
                                                className={styles.courseImage}
                                                src={image}
                                                alt={course.name}
                                            />
                                        ) : (
                                            <div className={styles.courseImagePlaceholder} />
                                        )}
                                    </div>
                                </Link>
                                <button
                                    onClick={() => openModal(course.course_id, course.name)}
                                    disabled={movingId === course.course_id}
                                    className={styles.recycleButton}
                                >
                                    {movingId === course.course_id ? 'Moving...' : 'Move to Recycle Bin'}
                                </button>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Модальное окно подтверждения */}
            {modalCourse && (
                <div className={styles.modalOverlay} onClick={closeModal}>
                    <div className={styles.modalContent} onClick={(e: React.MouseEvent<HTMLDivElement>) => e.stopPropagation()}>
                        <h3>Confirm move to Recycle Bin</h3>
                        <p>
                            Are you sure you want to move the course <strong>“{modalCourse.name}”</strong> to the Recycle Bin?
                            <br />
                            It will no longer appear in your purchased list.
                        </p>
                        <div className={styles.modalButtons}>
                            <button onClick={closeModal} className={styles.cancelBtn}>
                                Cancel
                            </button>
                            <button onClick={handleMoveToRecycleBin} className={styles.confirmBtn}>
                                Yes, move
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PurchasedCoursesPage;