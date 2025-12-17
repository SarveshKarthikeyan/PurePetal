
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { categories } from '../../data/neemGlowData';
import SectionWrapper from '../common/SectionWrapper';
import AnimatedSection from '../common/AnimatedSection';

const ShopByConcern = () => {
    return (
        <SectionWrapper id="shop-concern">
            <AnimatedSection className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Shop by Concern</h2>
                <p className="text-neem-muted max-w-2xl mx-auto">
                    Find the perfect ritual for your skin’s unique needs. Pure, targeted care for every concern.
                </p>
            </AnimatedSection>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {categories.map((cat, idx) => (
                    <AnimatedSection key={cat.id} delay={idx * 0.1}>
                        <a
                            href={`#shop?concern=${encodeURIComponent(cat.title)}`}
                            className="block"
                        >
                            <div className={`group relative overflow-hidden rounded-2xl h-64 flex flex-col justify-between transition-all duration-300 hover:shadow-lg cursor-pointer`}>
                                {/* Background Image */}
                                {cat.image && (
                                    <div className="absolute inset-0">
                                        <img
                                            src={cat.image}
                                            alt={cat.title}
                                            className="w-full h-full object-cover"
                                        />
                                        <div className={`absolute inset-0 ${cat.color} opacity-60 group-hover:opacity-50 transition-opacity`}></div>
                                    </div>
                                )}

                                {/* Content */}
                                <div className="relative z-10 p-8 flex flex-col justify-between h-full">
                                    <div>
                                        <h3 className="text-xl font-bold text-neem-text mb-2 group-hover:text-neem-primary-dark transition-colors">{cat.title}</h3>
                                        <p className="text-neem-text/80 text-sm font-medium">{cat.desc}</p>
                                    </div>

                                    <div className="flex items-center gap-2 text-neem-text font-medium text-sm group-hover:gap-3 transition-all">
                                        <span>Explore</span>
                                        <ArrowRight size={16} />
                                    </div>

                                    {/* Decorative Circle */}
                                    <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-white/20 rounded-full group-hover:scale-110 transition-transform duration-500"></div>
                                </div>
                            </div>
                        </a>
                    </AnimatedSection>
                ))}
            </div>
        </SectionWrapper>
    );
};

export default ShopByConcern;
