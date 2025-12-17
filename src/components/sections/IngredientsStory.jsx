
import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { ingredientsStory } from '../../data/neemGlowData';
import SectionWrapper from '../common/SectionWrapper';
import AnimatedSection from '../common/AnimatedSection';

const IngredientsStory = () => {
    return (
        <SectionWrapper id="ingredients" className="bg-white">
            <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">

                {/* Left Image Side */}
                <AnimatedSection className="flex-1 w-full">
                    <div className="relative aspect-auto md:aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                        <img
                            src="/images/ingredients.png"
                            alt="Natural botanical ingredients"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </AnimatedSection>

                {/* Right Content Side */}
                <AnimatedSection delay={0.2} className="flex-1 text-left">
                    <span className="text-neem-primary-dark font-bold text-sm tracking-widest uppercase mb-2 block">Our Philosophy</span>
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 text-neem-text">{ingredientsStory.title}</h2>
                    <p className="text-lg text-neem-muted mb-8 leading-relaxed">
                        {ingredientsStory.text}
                    </p>

                    <ul className="space-y-4 mb-8">
                        {ingredientsStory.bullets.map((bullet, idx) => (
                            <li key={idx} className="flex items-start gap-3 text-neem-text">
                                <div className="mt-1 flex-shrink-0 w-5 h-5 bg-neem-primary/20 rounded-full flex items-center justify-center">
                                    <Check size={12} className="text-neem-primary-dark" />
                                </div>
                                <span>{bullet}</span>
                            </li>
                        ))}
                    </ul>

                    <a
                        href="#shop"
                        className="inline-flex items-center gap-2 px-8 py-3.5 bg-neem-primary text-white font-medium rounded-full shadow-lg hover:bg-neem-primary-dark transition-all duration-300 transform hover:scale-105"
                    >
                        Shop Now <ArrowRight size={18} />
                    </a>
                </AnimatedSection>
            </div>
        </SectionWrapper>
    );
};

export default IngredientsStory;
