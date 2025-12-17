
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { heroSlides } from '../../data/neemGlowData';
import SectionWrapper from '../common/SectionWrapper';

const HeroCarousel = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [direction, setDirection] = useState(0);

    const slideCount = heroSlides.length;

    const nextSlide = useCallback(() => {
        setDirection(1);
        setCurrentSlide((prev) => (prev + 1) % slideCount);
    }, [slideCount]);

    const prevSlide = useCallback(() => {
        setDirection(-1);
        setCurrentSlide((prev) => (prev - 1 + slideCount) % slideCount);
    }, [slideCount]);

    const goToSlide = useCallback((index) => {
        setDirection(index > currentSlide ? 1 : -1);
        setCurrentSlide(index);
    }, [currentSlide]);

    // Auto-rotation
    useEffect(() => {
        if (isPaused) return;

        const interval = setInterval(() => {
            nextSlide();
        }, 6000); // 6 seconds per slide

        return () => clearInterval(interval);
    }, [isPaused, nextSlide]);

    const slide = heroSlides[currentSlide];

    // Slide transition variants
    const slideVariants = {
        enter: (direction) => ({
            x: direction > 0 ? 30 : -30,
            opacity: 0,
        }),
        center: {
            x: 0,
            opacity: 1,
        },
        exit: (direction) => ({
            x: direction > 0 ? -30 : 30,
            opacity: 0,
        }),
    };

    // Visual composition renderer - displays product images
    const renderVisual = (visual) => {
        if (!visual.image) return null;

        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="w-full h-full flex items-center justify-center"
            >
                <img
                    src={visual.image}
                    alt={`${visual.productName} - ${visual.productSubtitle}`}
                    className="w-full h-full object-cover rounded-3xl shadow-2xl"
                />
            </motion.div>
        );
    };

    return (
        <div
            id="hero"
            className="relative pt-24 pb-12 overflow-hidden bg-neem-bg"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            <SectionWrapper className="!py-0">
                <div className="flex flex-col-reverse md:flex-row items-center gap-12 md:gap-8 min-h-[85vh] relative">

                    <AnimatePresence mode="wait" custom={direction}>
                        <motion.div
                            key={currentSlide}
                            custom={direction}
                            variants={slideVariants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
                            className="flex-1 text-center md:text-left z-10"
                        >
                            {/* Eyebrow */}
                            <span className="inline-block text-neem-primary-dark font-medium tracking-wide uppercase text-sm mb-4">
                                {slide.eyebrow}
                            </span>

                            {/* Title */}
                            <h1 className="text-4xl md:text-6xl font-sans font-bold text-neem-text leading-tight mb-6">
                                {slide.title}
                            </h1>

                            {/* Description */}
                            <p className="text-neem-muted text-lg md:text-xl max-w-lg mx-auto md:mx-0 mb-8 leading-relaxed">
                                {slide.description}
                            </p>

                            {/* Buttons */}
                            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                                <a
                                    href="#shop"
                                    className="px-8 py-3.5 bg-neem-primary text-white font-medium rounded-full shadow-lg hover:bg-neem-primary-dark transition-all duration-300 transform hover:scale-105 text-center"
                                >
                                    Shop Now
                                </a>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Right Visual Composition */}
                    <div className="flex-1 relative w-full flex justify-center items-center">
                        <AnimatePresence mode="wait" custom={direction}>
                            <motion.div
                                key={`visual-${currentSlide}`}
                                custom={direction}
                                variants={slideVariants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
                                className="relative w-full max-w-lg aspect-square"
                            >
                                {/* Background blur shape */}
                                <motion.div
                                    key={`bg-${currentSlide}`}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.8 }}
                                    className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] ${slide.visual.bgColor} rounded-full blur-3xl -z-10`}
                                />

                                {/* Product composition */}
                                <div className="w-full h-full relative">
                                    {renderVisual(slide.visual)}
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>

                {/* Navigation Controls */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-6 z-20">
                    {/* Arrow Buttons */}
                    <button
                        onClick={prevSlide}
                        className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm border border-gray-200 flex items-center justify-center hover:bg-white hover:shadow-md transition-all duration-300 text-neem-text"
                        aria-label="Previous slide"
                    >
                        <ChevronLeft size={20} />
                    </button>

                    {/* Dot Indicators */}
                    <div className="flex gap-2">
                        {heroSlides.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => goToSlide(index)}
                                className={`transition-all duration-300 rounded-full ${index === currentSlide
                                    ? 'w-8 h-2 bg-neem-primary'
                                    : 'w-2 h-2 bg-gray-300 hover:bg-gray-400'
                                    }`}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>

                    <button
                        onClick={nextSlide}
                        className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm border border-gray-200 flex items-center justify-center hover:bg-white hover:shadow-md transition-all duration-300 text-neem-text"
                        aria-label="Next slide"
                    >
                        <ChevronRight size={20} />
                    </button>
                </div>
            </SectionWrapper>
        </div>
    );
};

export default HeroCarousel;
