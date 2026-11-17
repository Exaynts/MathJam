import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import api from '../../services/api';
import ConfirmationModal from '../common/ConfirmationModal';
import { Course } from '../../types';
import styles from '../../styles/pages/CreatedCoursesPage.module.css';

/**
 * Отрисовать страницу с созданными пользователем курсами.
 */
const CreatedCoursesPage = (): React.JSX.Element => {
    const { isAuthenticated } = useAuth();
    const navigate = useNavigate();
    const [courses, setCourses] = useState<Course[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [deletingId, setDeletingId] = useState<number | null>(null);
    const [modalOpen, setModalOpen] = useState<boolean>(false);
    const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

    useEffect(() => {
        if (isAuthenticated) {
            fetchCreatedCourses();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isAuthenticated]);

    /**
     * Загрузить список созданных курсов.
     */
    const fetchCreatedCourses = async (): Promise<void> => {
        setLoading(true);
        try {
            const response = await api.get<{ results: Course[] }>('/courses/my_created/');
            setCourses(response.data.results || response.data);
            setError(null);
        } catch (err: any) {
            console.error(err);
            setError('Failed to load created courses');
        } finally {
            setLoading(false);
        }
    };

    /**
     * Открыть модальное окно удаления.
     */
    const openDeleteModal = (course: Course): void => {
        setSelectedCourse(course);
        setModalOpen(true);
    };

    /**
     * Закрыть модальное окно удаления.
     */
    const closeModal = (): void => {
        setModalOpen(false);
        setSelectedCourse(null);
    };

    /**
     * Удалить выбранный курс.
     */
    const handleDelete = async (): Promise<void> => {
        if (!selectedCourse) return;
        setDeletingId(selectedCourse.course_id);
        try {
            await api.delete(`/courses/${selectedCourse.course_id}/`);
            setCourses(prev => prev.filter(c => c.course_id !== selectedCourse.course_id));
            closeModal();
        } catch (err: any) {
            console.error(err);
            alert('Error deleting course');
        } finally {
            setDeletingId(null);
        }
    };

    /**
     * Перейти на страницу редактирования курса.
     */
    const handleEdit = (courseId: number): void => {
        navigate(`/edit-course/${courseId}`);
    };

    if (!isAuthenticated) {
        return <div className={styles.message}>Please log in to view your created courses.</div>;
    }

    if (loading) return <div className={styles.loading}>Loading...</div>;
    if (error) return <div className={styles.error}>{error}</div>;

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>My Created Courses</h1>
            {courses.length === 0 ? (
                <p className={styles.empty}>You haven't created any courses yet.</p>
            ) : (
                <div className={styles.coursesGrid}>
                    {courses.map(course => (
                        <div key={course.course_id} className={styles.courseCard}>
                            <Link to={`/courses/${course.course_id}`} className={styles.cardLink}>
                                <h3 className={styles.courseName}>{course.name}</h3>
                                <p className={styles.coursePrice}>{course.price} ₽</p>
                                <p className={styles.courseRating}>★ {course.rating || 0}</p>
                                {course.image && (
                                    <div className={styles.imageWrapper}>
                                        <img src={course.image} alt={course.name} />
                                    </div>
                                )}
                            </Link>
                            <div className={styles.actionButtons}>
                                <button
                                    onClick={() => handleEdit(course.course_id)}
                                    className={styles.editBtn}
                                    title="Edit course"
                                >
                                    ✏️
                                </button>
                                <button
                                    onClick={() => openDeleteModal(course)}
                                    disabled={deletingId === course.course_id}
                                    className={styles.deleteBtn}
                                    title="Delete course"
                                >
                                    {deletingId === course.course_id ? '...' : '🗑️'}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <ConfirmationModal
                isOpen={modalOpen}
                title="Delete Course"
                message={`Are you sure you want to delete the course "${selectedCourse?.name}"? This action cannot be undone, and all lessons will be permanently removed.`}
                onConfirm={handleDelete}
                onCancel={closeModal}
                confirmText="Delete"
                cancelText="Cancel"
                confirmDisabled={deletingId !== null}
            />
        </div>
    );
};

export default CreatedCoursesPage;