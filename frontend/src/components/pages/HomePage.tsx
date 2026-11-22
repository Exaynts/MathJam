import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from '../../styles/pages/HomePage.module.scss'; // Переименуй файл!

const HomePage = (): React.JSX.Element => {
    const [currentSlide, setCurrentSlide] = useState<number>(0);
    const totalSlides: number = 3;

    const images: string[] = [
        '/images/index/image1.PNG',
        '/images/index/image2.PNG',
        '/images/index/image3.PNG'
    ];

    const descriptions: string[] = [
        'Our average rate is 4.8',
        'More than 800 people have studied with us',
        'The result is noticed even after two weeks of learning'
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % totalSlides);
        }, 15000);
        return () => clearInterval(interval);
    }, []);

    const goToPrevSlide = (): void => {
        setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
    };

    const goToNextSlide = (): void => {
        setCurrentSlide((prev) => (prev + 1) % totalSlides);
    };

    const goToSlide = (index: number): void => {
        setCurrentSlide(index);
    };

    return (
        <div className={styles.home}>
            {/* 1. Hero Section */}
            <section className={styles.hero}>
                <div className={styles.hero__intro}>
                    <h1 className={styles.hero__title}>Learn with MathJam!</h1>
                    <p className={styles.hero__subtitle}>
                        Would you like to start <br />
                        your educational journey Right Now?
                    </p>
                    <Link to="/register" className="get-started-btn">
                        Get Started
                    </Link>
                </div>

                <div className={styles.hero__carousel_wrapper}>
                    <div className={styles.carousel}>
                        <div
                            className={styles.carousel__slides}
                            style={{ transform: `translateX(-${currentSlide * 33.333}%)` }}
                        >
                            {images.map((img, index) => (
                                <div className={styles.carousel__slide} key={index}>
                                    <img
                                        className={styles.carousel__image}
                                        src={img}
                                        alt={`Math concept ${index + 1}`}
                                        aria-description={descriptions[index]}
                                    />
                                </div>
                            ))}
                        </div>

                        <button className={`${styles.carousel__btn} ${styles['carousel__btn--prev']}`} onClick={goToPrevSlide}>‹</button>
                        <button className={`${styles.carousel__btn} ${styles['carousel__btn--next']}`} onClick={goToNextSlide}>›</button>

                        <div className={styles.carousel__indicators}>
                            {[0, 1, 2].map((index) => (
                                <span
                                    key={index}
                                    className={`${styles.carousel__indicator} ${currentSlide === index ? styles['carousel__indicator--active'] : ''}`}
                                    onClick={() => goToSlide(index)}
                                />
                            ))}
                        </div>
                    </div>
                    <p className={styles.hero__promo_phrase}>
                        Don't be afraid to try! The first lesson is free!
                    </p>
                </div>
            </section>

            {/* 2. Info Block */}
            <div className={styles.info_block}>
                <p>MathJam is a website for online mathematics courses for children and students.</p>
            </div>

            {/* 3. Advantages Section */}
            <section className={styles.advantages}>
                <div className={styles.card}>
                    <h2 className={styles.card__title}>What can we give</h2>
                    <ul className={styles.card__list}>
                        <li className={styles.card__list_item}><span>We have a specially prepared database of video lessons and practical assignments</span></li>
                        <li className={styles.card__list_item}><span>A system that allows you to fully unlock learning potential by choosing the right topic for each lesson</span></li>
                        <li className={styles.card__list_item}><span>We also learn better than working through long school textbooks</span></li>
                        <li className={styles.card__list_item}><span>We break down complex concepts into simple ones and analyze them individually for a complete understanding of the material</span></li>
                        <li className={styles.card__list_item}>
                            <span>More information can be found in the section </span>
                            <Link to="/aboutUs" className={styles.card__link}>About us</Link>
                        </li>
                    </ul>
                </div>
            </section>

            {/* 4. Reviews Section */}
            <section className={styles.reviews}>
                <div className={styles.card}>
                    <h2 className={styles.card__title}>Our reviews</h2>
                    <ul className={styles.reviews__list}>
                        <li className={styles.review}>
                            <p className={styles.review__text}>MathJam completely changed my attitude towards mathematics...</p>
                            <div className={styles.review__author}>
                                <span>Alex M.</span>
                                <div className={styles.review__rating}>★★★★★</div>
                            </div>
                        </li>
                        <li className={styles.review}>
                            <p className={styles.review__text}>As a teacher, I recommend MathJam to all my students...</p>
                            <div className={styles.review__author}>
                                <span>Sarah K., Math Teacher</span>
                                <div className={styles.review__rating}>★★★★★</div>
                            </div>
                        </li>
                        <li className={styles.review}>
                            <p className={styles.review__text}>I was struggling with calculus for months until I found MathJam...</p>
                            <div className={styles.review__author}>
                                <span>Michael R.</span>
                                <div className={styles.review__rating}>★★★★☆</div>
                            </div>
                        </li>
                    </ul>
                </div>
            </section>
        </div>
    );
};

export default HomePage;