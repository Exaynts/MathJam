import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ThemeToggle from '../common/ThemeToggle';
import { useHeroAnimation } from '../../hooks/useHeroAnimation';
import { useScrollAnimations } from '../../hooks/useScrollAnimations';
import { useCounters } from '../../hooks/useCounters';
import '../../styles/pages/HomePage.scss';

const HomePage = (): React.JSX.Element => {
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const totalSlides: number = 3;

  // Получить refs из хуков
  const heroRefs = useHeroAnimation();
  const scrollRefs = useScrollAnimations();
  const counterRefs = useCounters();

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
  }, [totalSlides]);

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
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero" ref={heroRefs.containerRef}>
        <ThemeToggle />
        <div className="hero__content">
          <h1 className="hero__title" ref={heroRefs.titleRef}>
            Learn with MathJam!
          </h1>
          <p className="hero__subtitle" ref={heroRefs.subtitleRef}>
            Would you like to start <br />
            your educational journey Right Now?
          </p>
          <Link
            to="/register"
            className="hero__get-started-btn"
            ref={heroRefs.buttonRef}
          >
            Get Started
          </Link>
        </div>
        <div className="hero__carousel-wrapper" ref={heroRefs.carouselRef}>
          <div className="carousel">
            <div
              className="carousel__slides"
              style={{ transform: `translateX(-${currentSlide * 33.333}%)` }}
            >
              {images.map((img, index) => (
                <div className="carousel__slide" key={index}>
                  <img
                    className="carousel__image"
                    src={img}
                    alt={`Math concept ${index + 1}`}
                    aria-description={descriptions[index]}
                  />
                </div>
              ))}
            </div>
            <button
              className="carousel__btn carousel__btn--prev"
              onClick={goToPrevSlide}
              type="button"
              aria-label="Previous slide"
            >
              ‹
            </button>
            <button
              className="carousel__btn carousel__btn--next"
              onClick={goToNextSlide}
              type="button"
              aria-label="Next slide"
            >
              ›
            </button>
            <div className="carousel__indicators">
              {[0, 1, 2].map((index) => (
                <button
                  key={index}
                  className={`carousel__indicator ${currentSlide === index ? 'carousel__indicator--active' : ''}`}
                  onClick={() => goToSlide(index)}
                  type="button"
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
          <div className="hero__promo-phrase" ref={heroRefs.promoRef}>
            <p>
                Don't be afraid to try! The first lesson is free!
            </p>
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="advantages" ref={scrollRefs.advantagesRef}>
        <div className="card">
          <h2 className="card__title">What can we give</h2>
          <ul className="card__list">
            <li className="card__list-item">
              <span>We have a specially prepared database of video lessons and practical assignments</span>
            </li>
            <li className="card__list-item">
              <span>A system that allows you to fully unlock learning potential by choosing the right topic for each lesson</span>
            </li>
            <li className="card__list-item">
              <span>We also learn better than working through long school textbooks</span>
            </li>
            <li className="card__list-item">
              <span>We break down complex concepts into simple ones and analyze them individually for a complete understanding of the material</span>
            </li>
            <li className="card__list-item">
              <span>More information can be found in the section </span>
              <Link to="/aboutUs" className="card__link">About us</Link>
            </li>
          </ul>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="reviews" ref={scrollRefs.reviewsRef}>
        <div className="card">
          <h2 className="card__title">Our reviews</h2>
          <ul className="reviews__list">
            <li className="review">
              <p className="review__text">MathJam completely changed my attitude towards mathematics...</p>
              <div className="review__author">
                <span>Alex M.</span>
                <div className="review__rating">★★★★★</div>
              </div>
            </li>
            <li className="review">
              <p className="review__text">As a teacher, I recommend MathJam to all my students...</p>
              <div className="review__author">
                <span>Sarah K., Math Teacher</span>
                <div className="review__rating">★★★★★</div>
              </div>
            </li>
            <li className="review">
              <p className="review__text">I was struggling with calculus for months until I found MathJam...</p>
              <div className="review__author">
                <span>Michael R.</span>
                <div className="review__rating">★★★★☆</div>
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="achievements" ref={counterRefs.containerRef}>
        <h2 className="achievements__title">Our achievements</h2>
        <div className="achievements__grid">
          <div className="achievement">
            <span className="achievement__counter" data-target="800">0</span>
            <span className="achievement__label">Students</span>
          </div>
          <div className="achievement">
            <span className="achievement__counter" data-target="4.8" data-decimal="true">0</span>
            <span className="achievement__label">Average rating</span>
          </div>
          <div className="achievement">
            <span className="achievement__counter" data-target="98">0</span>
            <span className="achievement__label">% satisfied</span>
          </div>
          <div className="achievement">
            <span className="achievement__counter" data-target="50">0</span>
            <span className="achievement__label">Courses</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;