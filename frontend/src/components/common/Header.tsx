import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import NotificationsDropdown from './NotificationsDropdown';
import styles from './Header.module.scss';

const Header = (): React.JSX.Element => {
    const { isAuthenticated, user, logout } = useAuth();
    const navigate = useNavigate();

    // Состояния для мобильного меню
    const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
    const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);

    const handleLogout = (): void => {
        logout();
        navigate('/');
        setIsMenuOpen(false);
    };

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
    const toggleSubmenu = (menuName: string) => {
        setActiveSubmenu(activeSubmenu === menuName ? null : menuName);
    };

    return (
        <header className={styles.header}>
            <Link to="/" className={styles.header__logo_link}>
                <img className={styles.header__icon} src="/images/logo.png" alt="Logo" />
            </Link>

            {/* Бургер для мобильных */}
            <button className={styles.header__burger} onClick={toggleMenu} aria-label="Toggle menu">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 12H21M3 6H21M3 18H21" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
            </button>

            {/* Навигация */}
            <nav className={`${styles.nav} ${isMenuOpen ? styles['nav--open'] : ''}`}>
                <ul className={styles.nav__list}>
                    <li className={styles.nav__item}>
                        <Link to="/" className={styles.nav__link} onClick={() => setIsMenuOpen(false)}>MathJam</Link>
                    </li>

                    {/* Courses */}
                    <li className={`${styles.nav__item} ${styles.dropdown}`}>
                        <Link to="/courses" className={styles.nav__link} onClick={() => setIsMenuOpen(false)}>Courses</Link>
                        <div className={styles.dropdown__content}>
                            <Link to="/courses?category=primary" className={styles.dropdown__item}>For Primary School</Link>
                            <Link to="/courses?category=ege" className={styles.dropdown__item}>Preparation for USE</Link>
                            <Link to="/courses?category=students" className={styles.dropdown__item}>For Students</Link>
                        </div>
                    </li>

                    {/* Авторизация */}
                    {!isAuthenticated && (
                        <li className={`${styles.nav__item} ${styles.dropdown}`}>
                            <div
                                className={styles.nav__link}
                                onClick={() => toggleSubmenu('auth')}
                            >
                                Sign-in/up
                            </div>
                            <div className={`${styles.dropdown__content} ${activeSubmenu === 'auth' ? styles['dropdown__content--open'] : ''}`}>
                                <Link to="/login" className={styles.dropdown__item} onClick={() => setIsMenuOpen(false)}>Sign-in</Link>
                                <Link to="/register" className={styles.dropdown__item} onClick={() => setIsMenuOpen(false)}>Sign-up</Link>
                            </div>
                        </li>
                    )}

                    {/* Мой профиль */}
                    {isAuthenticated && (
                        <>
                            <li className={styles.nav__item}>
                                <Link to="/profile" className={styles.nav__link} onClick={() => setIsMenuOpen(false)}>Profile</Link>
                            </li>
                            <li className={styles.nav__item}>
                                <NotificationsDropdown />
                            </li>
                            <li className={`${styles.nav__item} ${styles.dropdown}`}>
                                <div
                                    className={styles.nav__link}
                                    onClick={() => toggleSubmenu('my-courses')}
                                >
                                    My Courses
                                </div>
                                <div className={`${styles.dropdown__content} ${activeSubmenu === 'my-courses' ? styles['dropdown__content--open'] : ''}`}>
                                    <Link to="/saved-courses" className={styles.dropdown__item} onClick={() => setIsMenuOpen(false)}>Saved</Link>
                                    <Link to="/purchased-courses" className={styles.dropdown__item} onClick={() => setIsMenuOpen(false)}>Purchased</Link>
                                    <Link to="/recycle-bin" className={styles.dropdown__item} onClick={() => setIsMenuOpen(false)}>Recycle Bin</Link>
                                    <Link to="/create-course" className={styles.dropdown__item} onClick={() => setIsMenuOpen(false)}>Create Course</Link>
                                </div>
                            </li>
                            <li className={styles.nav__item}>
                                <button onClick={handleLogout} className={styles.nav__logout_btn}>Exit</button>
                            </li>
                        </>
                    )}
                </ul>
            </nav>
        </header>
    );
};

export default Header;