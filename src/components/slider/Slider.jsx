import { useState, useEffect, useCallback } from 'react';
import carousel from '../../assets/carousel.png';
import styles from './slider.module.css';

const Slider = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const slides = [
        {
            image: carousel,
            title: 'Aathel Integrated Solutions',
            subtitle: '16 YEARS OF WORKING EXPERIENCE',
            description: 'The company serves various sectors'
        },
        {
            image: carousel,
            title: 'INNOVATION & EXCELLENCE',
            subtitle: 'LEADING THE INDUSTRY',
            description: 'Delivering quality solutions for your business'
        },
        {
            image: carousel,
            title: 'YOUR TRUSTED PARTNER',
            subtitle: 'COMMITTED TO SUCCESS',
            description: 'Building lasting relationships with our clients'
        }
    ];

    const nextSlide = useCallback(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, [slides.length]);

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    };

    const goToSlide = (index) => {
        setCurrentSlide(index);
    };

    // Auto-play functionality
    useEffect(() => {
        const interval = setInterval(() => {
            nextSlide();
        }, 7000); // Change slide every 5 seconds

        return () => clearInterval(interval);
    }, [nextSlide]);

    return (
        <div className={styles.sliderContainer}>
            <div className={styles.sliderWrapper}>
                {slides.map((slide, index) => (
                    <div
                        key={index}
                        className={`${styles.slide} ${index === currentSlide ? styles.active : ''}`}
                        style={{ backgroundImage: `url(${slide.image})` }}
                    >
                        <div className={styles.slideOverlay}></div>
                        <div className={styles.slideContent}>
                            <h4 className={styles.textBefore}>{slide.subtitle}</h4>
                            <h1 className={styles.textMain}>{slide.title}</h1>
                            <h3 className={styles.textAfter}>{slide.description}</h3>
                        </div>
                    </div>
                ))}
            </div>

            {/* Navigation Arrows */}
            <button
                className={styles.prevButton}
                onClick={prevSlide}
                aria-label="Previous slide"
            >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M15 18l-6-6 6-6" />
                </svg>
            </button>
            <button
                className={styles.nextButton}
                onClick={nextSlide}
                aria-label="Next slide"
            >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 18l6-6-6-6" />
                </svg>
            </button>

            {/* Dots Indicator */}
            <div className={styles.dotsContainer}>
                {slides.map((_, index) => (
                    <button
                        key={index}
                        className={`${styles.dot} ${index === currentSlide ? styles.active : ''}`}
                        onClick={() => goToSlide(index)}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default Slider;