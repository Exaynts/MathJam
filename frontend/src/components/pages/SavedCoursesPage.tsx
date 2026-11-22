import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import api from '../../services/api';
import styles from '../../styles/pages/SavedCoursesPage.module.css';

/**
 * Отрисовать страницу с сохраненными курсами.
 */
const SavedCoursesPage = (): React.JSX.Element => {
    const { isAuthenticated } = useAuth();
    const [savedCourses, setSavedCourses] = useState<any[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [removingId, setRemovingId] = useState<number | null>(null);

    useEffect(() => {
        if (isAuthenticated) {
            fetchSavedCourses();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isAuthenticated]);

    /**
     * Загрузить список сохраненных курсов с сервера.
     */
    const fetchSavedCourses = async (): Promise<void> => {
        setLoading(true);
        try {
            const response = await api.get<{ results: any[] }>('/courses/saved_courses/');
            const data = response.data.results || response.data;
            setSavedCourses(data);
            setError(null);
        } catch (err: any) {
            console.error(err);
            setError('Failed to load saved courses');
        } finally {
            setLoading(false);
        }
    };

    /**
     * Удалить курс из сохраненных.
     */
    const handleRemove = async (courseId: number): Promise<void> => {
        setRemovingId(courseId);
        try {
            await api.post(`/courses/${courseId}/unsave/`);
            setSavedCourses(prev => prev.filter(item => item.course?.course_id !== courseId));
        } catch (err: any) {
            console.error(err);
            alert('Error removing course from saved');
        } finally {
            setRemovingId(null);
        }
    };

    const getCourseImage = (course: any): string | null => {
        const raw = course?.image || course?.image_url || course?.preview_image || null;
        if (!raw) return null;
        // Проверить относительный путь и дополнить адресом API
        if (raw.startsWith('/')) {
            const base = api.defaults.baseURL || '';
            const origin = base.replace(/\/api\/?$/, '');
            return `${origin}${raw}`;
        }
        return raw;
    };

    if (!isAuthenticated) {
        return <div className={styles.message}>Please log in to view saved courses.</div>;
    }

    if (loading) return <div className={styles.loading}>Loading...</div>;
    if (error) return <div className={styles.error}>{error}</div>;


    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Saved Courses</h1>
            {savedCourses.length === 0 ? (
                <p className={styles.empty}>You haven't saved any courses yet.</p>
            ) : (
                <div className={styles.coursesGrid}>
                    {savedCourses.map(item => {
                        const course = item.course;
                        if (!course) return null;
                        return (
                            <div key={course.course_id} className={styles.courseCard}>
                                <Link to={`/courses/${course.course_id}`} className={styles.cardLink}>
                                    <div className={styles.cardContent}>
                                        <div className={styles.cardInfo}>
                                            <h3 className={styles.courseName}>{course.name}</h3>
                                            <p className={styles.coursePrice}>{course.price} ₽</p>
                                            <p className={styles.courseRating}>★ {course.rating || 0}</p>
                                        </div>
                                        {/* Отобразить изображение курса */}
                                        {getCourseImage(course) && (
                                            <img
                                                className={styles.courseImage}
                                                src={getCourseImage(course)}
                                                alt={course.name}
                                            />
                                        )}
                                    </div>
                                </Link>
                                <button
                                    onClick={() => handleRemove(course.course_id)}
                                    disabled={removingId === course.course_id}
                                    className={styles.removeButton}
                                >
                                    {removingId === course.course_id ? 'Removing...' : 'Remove'}
                                </button>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default SavedCoursesPage;