import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import styles from '../../styles/pages/LoginPage.module.css';
import AdBanner from '../common/AdBanner';

/**
 * Отрисовать страницу входа в систему.
 */
const LoginPage = (): React.JSX.Element => {
    const [usernameOrEmail, setUsernameOrEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [error, setError] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    const [showLeftBanner, setShowLeftBanner] = useState<boolean>(true);
    const [showRightBanner, setShowRightBanner] = useState<boolean>(true);

    const hideLeft = (): void => setShowLeftBanner(false);
    const hideRight = (): void => setShowRightBanner(false);

    /**
     * Обработать отправку формы входа.
     */
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const result = await login(usernameOrEmail, password);
        setLoading(false);

        if (result.success) {
            navigate('/');
        } else {
            setError(result.error || 'Login failed');
        }
    };

    return (
        <div className={styles.loginContainer}>
            {/* Левый баннер */}
            <div className={styles.bannerLeft}>
               {showLeftBanner && <AdBanner onHide={hideLeft} />}
            </div>
            <div className={styles.dataForm}>
                <h1>Sign in</h1>
                {error && <div className={styles.errorMessage}>{error}</div>}
                <form onSubmit={handleSubmit}>
                    <div className={styles.formGroup}>
                        <label htmlFor="usernameOrEmail">Username or Email</label>
                        <input
                            type="text"
                            id="usernameOrEmail"
                            name="usernameOrEmail"
                            className={styles.textInput}
                            placeholder="Enter your username or email"
                            value={usernameOrEmail}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUsernameOrEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            className={styles.textInput}
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className={styles.signInButton} disabled={loading}>
                        {loading ? 'Signing in...' : 'Sign in'}
                    </button>

                    <div className={styles.registerLink}>
                        <p>
                            <span>You don't have an account? </span>
                            <Link to="/register">Sign up</Link>
                        </p>
                    </div>
                </form>
            </div>
            {/* Правый баннер */}
            <div className={styles.bannerRight}>
               {showRightBanner && <AdBanner onHide={hideRight} />}
            </div>
        </div>
    );
};

export default LoginPage;