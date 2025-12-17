
import React from 'react';
import { motion } from 'framer-motion';
import { heroData } from '../../data/neemGlowData';
import SectionWrapper from '../common/SectionWrapper';

const Hero = () => {
    return (
        <div id="hero" className="relative pt-24 pb-12 overflow-hidden bg-neem-bg">
            <SectionWrapper className="!py-0">
                <div className="flex flex-col-reverse md:flex-row items-center gap-12 md:gap-8 min-h-[85vh]">

                    {/* Left Content */}
                    <div className="flex-1 text-center md:text-left z-10">
                        <motion.span
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="inline-block text-neem-primary-dark font-medium tracking-wide uppercase text-sm mb-4"
                        >
                            {heroData.overline}
                        </motion.span>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="text-4xl md:text-6xl font-sans font-bold text-neem-text leading-tight mb-6"
                        >
                            {heroData.headline}
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="text-neem-muted text-lg md:text-xl max-w-lg mx-auto md:mx-0 mb-8 leading-relaxed"
                        >
                            {heroData.subtext}
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
                        >
                            <button className="px-8 py-3.5 bg-neem-primary text-white font-medium rounded-full shadow-lg hover:bg-neem-primary-dark transition-all duration-300 transform hover:scale-105">
                                {heroData.primaryBtn}
                            </button>
                            <button className="px-8 py-3.5 border-2 border-neem-primary text-neem-primary-dark font-medium rounded-full hover:bg-green-50 transition-all duration-300">
                                {heroData.secondaryBtn}
                            </button>
                        </motion.div>
                    </div>

                    {/* Right Image/Mockup */}
                    <div className="flex-1 relative w-full flex justify-center items-center">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.4, duration: 0.8 }}
                            className="relative w-full max-w-lg aspect-square"
                        >
                            {/* Abstract Background Shapes */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-green-50/50 rounded-full blur-3xl -z-10 animate-pulse-slow"></div>

                            {/* Product Composition Placeholder */}
                            <div className="w-full h-full relative">
                                {/* Main Bottle */}
                                <motion.div
                                    animate={{ y: [-10, 10, -10] }}
                                    transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                                    className="absolute top-[10%] left-[25%] w-[50%] h-[80%] bg-gradient-to-br from-white to-gray-50 rounded-t-full rounded-b-3xl shadow-2xl border border-white/40 z-20 flex flex-col items-center justify-end pb-8"
                                >
                                    <div className="text-center">
                                        <div className="text-neem-primary font-bold text-lg tracking-wider mb-1">PurePetal</div>
                                        <div className="text-neem-muted text-xs uppercase tracking-widest">Ritual Oil</div>
                                    </div>
                                </motion.div>

                                {/* Secondary Jar */}
                                <motion.div
                                    animate={{ y: [5, -5, 5] }}
                                    transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 1 }}
                                    className="absolute bottom-[5%] right-[5%] w-[35%] h-[35%] bg-white rounded-full shadow-xl border border-gray-100 z-30 flex items-center justify-center"
                                >
                                    <div className="w-[80%] h-[1px] bg-gray-100"></div>
                                </motion.div>

                                {/* Leaf Accents (CSS Shapes) */}
                                <div className="absolute top-[20%] right-[10%] w-16 h-16 bg-neem-primary/20 rounded-tr-[3rem] rounded-bl-[3rem] -rotate-12 blur-sm"></div>
                                <div className="absolute bottom-[20%] left-[5%] w-12 h-12 bg-neem-primary/30 rounded-tl-[2rem] rounded-br-[2rem] rotate-45 blur-sm"></div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </SectionWrapper>
        </div>
    );
};

export default Hero;
