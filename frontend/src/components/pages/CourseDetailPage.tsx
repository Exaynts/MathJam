import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import api from '../../services/api';
import ConfirmationModal from '../common/ConfirmationModal';
import StarRating from '../common/StarRating';
import { Course } from '../../types';
import styles from '../../styles/pages/CourseDetailPage.module.css';

// Для Books API (рекомендуемые книги)
import { useBooks } from '../../hooks/useBooks';
import { bookFavorites } from '../../storage/favorites';
import { openLibraryApi } from '../../api/openlibrary';
import type { Book, BookFilters } from '../../types/book';

/**
 * Отрисовать иконку корзины (SVG).
 */
const TrashIcon = (): React.JSX.Element => (
    <svg className={styles.trashIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 6h18" />
        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
        <path d="M8 4V3a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v1" />
        <line x1="10" y1="11" x2="10" y2="17" />
        <line x1="14" y1="11" x2="14" y2="17" />
    </svg>
);

/**
 * Отрисовать страницу с детальной информацией о курсе.
 */
const CourseDetailPage = (): React.JSX.Element | null => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { isAuthenticated, user } = useAuth();

    const [course, setCourse] = useState<Course | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [isSaved, setIsSaved] = useState<boolean>(false);
    const [isPurchased, setIsPurchased] = useState<boolean>(false);
    const [progress, setProgress] = useState<number>(0);
    const [completedLessons, setCompletedLessons] = useState<number[]>([]);
    const [actionLoading, setActionLoading] = useState<boolean>(false);
    const [showPurchaseModal, setShowPurchaseModal] = useState<boolean>(false);
    const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
    const [userRating, setUserRating] = useState<number | null>(null);

    useEffect(() => {
        fetchCourseDetails();
        if (isAuthenticated) {
            fetchUserStatus();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id, isAuthenticated]);

    /**
     * Загрузить детали курса.
     */
    const fetchCourseDetails = async (): Promise<void> => {
        setLoading(true);
        try {
            const response = await api.get<Course>(`/courses/${id}/`);
            const courseData = response.data;
            setCourse(courseData);
            setError(null);

            // Если пользователь является автором курса – редирект на редактирование
            if (isAuthenticated && user && courseData.created_by_id === user.id) {
                navigate(`/edit-course/${id}`, { replace: true });
            }
        } catch (err: any) {
            console.error(err);
            setError('Failed to load course');
        } finally {
            setLoading(false);
        }
    };

    /**
     * Загрузить статус пользователя относительно курса (куплен, сохранен, оценен).
     */
    const fetchUserStatus = async (): Promise<void> => {
        try {
            const savedRes = await api.get<{ results: any[] }>('/courses/saved_courses/');
            const savedCourses = savedRes.data.results || savedRes.data || [];
            const isCourseSaved = savedCourses.some(
                item => Number(item.course?.course_id) === parseInt(id as string)
            );
            setIsSaved(isCourseSaved);

            const purchasedRes = await api.get<{ results: any[] }>('/courses/purchased_courses/');
            console.log('Purchased status raw response:', purchasedRes.data);
            const purchasedCourses = purchasedRes.data.results || purchasedRes.data || [];
            const purchased = purchasedCourses.find(
                item => Number(item.course?.course_id ?? item.course_id) === parseInt(id as string)
            );

            if (purchased) {
                setIsPurchased(true);
                setProgress(purchased.progress || 0);
                const progressRes = await api.get<any[]>('/lesson-progress/my-progress/');
                const progressData = progressRes.data;
                const courseProgress = progressData.find(p => p.course_id === parseInt(id as string));
                if (courseProgress) {
                    setCompletedLessons(courseProgress.completed_lessons || []);
                }
            } else {
                setIsPurchased(false);
            }

            try {
                const ratingRes = await api.get<{ rating: number | null }>(`/courses/${id}/my-rating/`);
                setUserRating(ratingRes.data.rating);
            } catch (err) {
                console.error('Failed to load user rating', err);
            }
        } catch (err: any) {
            console.error('Error loading user status:', err);
        }
    };

    /**
     * Обработать покупку курса.
     */
    const handlePurchaseConfirm = async (): Promise<void> => {
        setActionLoading(true);
        try {
            await api.post(`/courses/${id}/purchase/`);
            setIsPurchased(true);
            setProgress(0);
            alert('The course has been successfully purchased!');
            await fetchUserStatus();
        } catch (err: any) {
            console.error(err);
            alert('Error when purchasing course');
        } finally {
            setActionLoading(false);
            setShowPurchaseModal(false);
        }
    };

    /**
     * Обработать перемещение курса в корзину.
     */
    const handleDeleteCourse = async (): Promise<void> => {
        setActionLoading(true);
        try {
            await api.post(`/courses/${id}/move_to_recycle_bin/`);
            setIsPurchased(false);
            alert('Course moved to recycle bin');
            navigate('/courses');
        } catch (err: any) {
            console.error(err);
            alert('Error moving course to bin');
        } finally {
            setActionLoading(false);
            setShowDeleteModal(false);
        }
    };

    /**
     * Переключить состояние избранного.
     */
    const handleSaveToggle = async (): Promise<void> => {
        if (!isAuthenticated) {
            navigate('/login');
            return;
        }
        setActionLoading(true);
        try {
            if (isSaved) {
                await api.post(`/courses/${id}/unsave/`);
                setIsSaved(false);
            } else {
                await api.post(`/courses/${id}/save/`);
                setIsSaved(true);
            }
        } catch (err: any) {
            console.error(err);
            alert('Error saving course');
        } finally {
            setActionLoading(false);
        }
    };

    /* Найти книги по названию курса*/
    useEffect(() => {
      if (course?.name) {
        setBookFilters({ search: course.name, sort: 'relevance' });
      }
    }, [course?.name]);

    /**
     * Перейти к первому непройденному уроку.
     */
    const handleContinue = (): void => {
        if (course && course.lessons && course.lessons.length) {
            const firstIncomplete = course.lessons.find(lesson => !completedLessons.includes(lesson.lesson_id));
            if (firstIncomplete) {
                navigate(`/courses/${course.course_id}/lessons/${firstIncomplete.lesson_id}`);
            } else if (course.lessons.length > 0) {
                navigate(`/courses/${course.course_id}/lessons/${course.lessons[0].lesson_id}`);
            }
        }
    };

    /**
     * Обработать клик по кнопке "Купить".
     */
    const handleBuyClick = (): void => {
        if (!isAuthenticated) {
            navigate('/login');
            return;
        }
        setShowPurchaseModal(true);
    };

    /**
     * Отформатировать цену.
     */
    const formatPrice = (price: number | string): string => {
        const num = Number(price);
        return num % 1 === 0 ? num.toFixed(0) : num.toFixed(2);
    };

    // Добавить в компонент после объявления состояния курса
    const [bookFilters, setBookFilters] = useState<BookFilters>({
      search: course?.name || '',
      sort: 'relevance',
    });
    const { state: booksState } = useBooks(bookFilters);

    // Обновить поиск при изменении курса
    useEffect(() => {
      if (course?.name) {
        setBookFilters({ search: course.name, sort: 'relevance' });
      }
    }, [course?.name]);

    /* Задать поведение при различных состояниях страницы */

    if (loading) return <div className={styles.loading}>Loading...</div>;
    if (error) return <div className={styles.error}>{error}</div>;
    if (!course) return null;

    const hasDiscount = course.discount && course.discount > 0;
    const discountedPrice = course.discounted_price || course.price;
    const finalPrice = formatPrice(discountedPrice);
    const originalPrice = formatPrice(course.price);

    return (
        <div className={styles.container}>
            <div className={styles.navigation}>
                <button onClick={() => navigate('/courses')} className={styles.backButton}>
                    ← Go to courses
                </button>
            </div>

            <div className={styles.courseHeaderCard}>
                <div className={styles.headerLeft}>
                    <h1 className={styles.title}>{course.name}</h1>
                    <div className={styles.meta}>
                        <span className={styles.rating}>★ {Number(course.rating || 0).toFixed(1)}</span>
                        <span className={styles.category}>
                            Category: <Link to={`/courses?category=${course.category?.slug}`}>{course.category?.title}</Link>
                        </span>
                        <span className={styles.author}>Author: {course.author_name || 'MathJam'}</span>
                    </div>
                </div>
                <div className={styles.headerRight}>
                    <div className={styles.priceBlock}>
                        {hasDiscount ? (
                            <>
                                <span className={styles.oldPrice}>{originalPrice}₽</span>
                                <span className={styles.currentPrice}>{finalPrice}₽</span>
                                <span className={styles.discountBadge}>-{course.discount}%</span>
                            </>
                        ) : (
                            <span className={styles.currentPrice}>{finalPrice}₽</span>
                        )}
                    </div>
                    {!isPurchased ? (
                        <>
                            <button
                                onClick={handleBuyClick}
                                disabled={actionLoading}
                                className={styles.purchaseButton}
                            >
                                {actionLoading ? 'Processing...' : 'Buy course'}
                            </button>
                            <button
                                onClick={handleSaveToggle}
                                disabled={actionLoading}
                                className={`${styles.saveButton} ${isSaved ? styles.saved : ''}`}
                            >
                                {isSaved ? '★ In favorites' : '☆ Save'}
                            </button>
                        </>
                    ) : (
                        <div className={styles.buttonGroup}>
                            <button
                                onClick={handleContinue}
                                className={styles.continueButton}
                            >
                                Continue training
                            </button>
                            <button
                                onClick={() => setShowDeleteModal(true)}
                                className={styles.deleteCourseButton}
                                title="Move to recycle bin"
                            >
                                <TrashIcon />
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {course.image && (
                <div className={styles.imageWrapper}>
                    <img src={course.image} alt={course.name} className={styles.image} />
                </div>
            )}

            <div className={styles.descriptionCard}>
                <h2>About the course</h2>
                <p>{course.description || 'No description'}</p>
            </div>

            {isPurchased && (
                <div className={styles.progressCard}>
                    <div className={styles.progressHeader}>
                        <span>Your progress</span>
                        <span>{progress}%</span>
                    </div>
                    <div className={styles.progressBar}>
                        <div className={styles.progressFill} style={{ width: `${progress}%` }}></div>
                    </div>
                </div>
            )}

            {isPurchased && (
                <div className={styles.ratingSection}>
                    <div className={styles.ratingLabel}>Your course rating:</div>
                    <StarRating
                        courseId={course.course_id}
                        initialRating={userRating}
                        readonly={false}
                        onRatingChange={(data: { userRating: number; avgRating: number }) => {
                            setCourse(prev => prev ? { ...prev, rating: data.avgRating } : null);
                            setUserRating(data.userRating);
                        }}
                    />
                </div>
            )}

            <div className={styles.lessonsCard}>
                <h2>Course lessons ({course.lessons?.length || 0})</h2>
                {isPurchased ? (
                    <div className={styles.lessonsList}>
                        {course.lessons && course.lessons.length > 0 ? (
                            course.lessons.map(lesson => {
                                const isCompleted = completedLessons.includes(lesson.lesson_id);
                                return (
                                    <Link
                                        key={lesson.lesson_id}
                                        to={`/courses/${course.course_id}/lessons/${lesson.lesson_id}`}
                                        className={`${styles.lessonLink} ${isCompleted ? styles.completed : ''}`}
                                    >
                                        <span className={styles.lessonOrder}>{lesson.order}.</span>
                                        <span className={styles.lessonName}>{lesson.name}</span>
                                        {isCompleted && <span className={styles.completedBadge}>✓</span>}
                                    </Link>
                                );
                            })
                        ) : (
                            <p>There are no lessons yet</p>
                        )}
                    </div>
                ) : (
                    <div className={styles.lessonsList}>
                        {course.lessons && course.lessons.length > 0 ? (
                            course.lessons.map(lesson => (
                                <div key={lesson.lesson_id} className={styles.lessonLocked}>
                                    <span className={styles.lessonOrder}>{lesson.order}.</span>
                                    <span className={styles.lessonName}>{lesson.name}</span>
                                    <span className={styles.lockedIcon}>🔒</span>
                                </div>
                            ))
                        ) : (
                            <p>There are no lessons yet</p>
                        )}
                    </div>
                )}
            </div>

            {isAuthenticated && user?.is_staff && (
                <div className={styles.adminActions}>
                    <button onClick={() => navigate(`/courses/edit/${course.course_id}`)} className={styles.editButton}>
                        Edit Course
                    </button>
                    <button onClick={() => { if (window.confirm('Delete the Course?')) api.delete(`/courses/${course.course_id}/`).then(() => navigate('/courses')); }} className={styles.deleteButton}>
                        Delete Course
                    </button>
                </div>
            )}

            <ConfirmationModal
                isOpen={showPurchaseModal}
                title="Confirm Purchase"
                message={`Are you sure you want to purchase this course? ${finalPrice}₽ will be deducted from your account.`}
                onConfirm={handlePurchaseConfirm}
                onCancel={() => setShowPurchaseModal(false)}
                confirmText="Confirm"
                cancelText="Cancel"
            />

            <ConfirmationModal
                isOpen={showDeleteModal}
                title="Delete Course"
                message="Are you sure you want to delete this course from your purchased list? It will be moved to the recycle bin and you can restore it later."
                onConfirm={handleDeleteCourse}
                onCancel={() => setShowDeleteModal(false)}
                confirmText="Delete"
                cancelText="Cancel"
            />

            {/* Добавить JSX перед закрывающим div компонента */}
            {booksState.status === 'success' && booksState.data.length > 0 && (
              <section className="related-books">
                <h2 className="related-books__title">Related Books</h2>
                <div className="related-books__grid">
                  {booksState.data.slice(0, 4).map((book) => {
                    const isFavorite = bookFavorites.has(book.key);
                    return (
                      <div key={book.key} className="related-books__card">
                        <button
                          className={`related-books__favorite ${isFavorite ? 'related-books__favorite--active' : ''}`}
                          onClick={() => bookFavorites.toggle(book.key)}
                          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                        >
                          <svg width="20" height="20" viewBox="0 0 24 24" fill={isFavorite ? 'currentColor' : 'none'} xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 21.35L10.55 20.03C5.4 15.36 2 12.28 2 8.5C2 5.42 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.09C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.42 22 8.5C22 12.28 18.6 15.36 13.45 20.04L12 21.35Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </button>
                        <img
                          className="related-books__cover"
                          src={book.cover_i ? openLibraryApi.getCoverUrl(book.cover_i, 'S') : '/images/book-placeholder.png'}
                          alt={book.title}
                          loading="lazy"
                        />
                        <div className="related-books__body">
                          <h3 className="related-books__book-title">{book.title}</h3>
                          <p className="related-books__authors">
                            {book.author_name?.slice(0, 2).join(', ') || 'Unknown author'}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
        )}
        </div>
    );
};

export default CourseDetailPage;