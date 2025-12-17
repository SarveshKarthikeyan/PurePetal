
import React from 'react';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '../../data/neemGlowData';
import SectionWrapper from '../common/SectionWrapper';
import AnimatedSection from '../common/AnimatedSection';

const Testimonials = () => {
    return (
        <div className="bg-neem-secondary/20 border-y border-neem-secondary/30">
            <SectionWrapper id="reviews">
                <AnimatedSection className="text-center mb-12">
                    <h2 className="text-3xl font-bold mb-4">Loved by our Community</h2>
                    <div className="flex justify-center gap-1 text-neem-primary">
                        <Star size={20} fill="currentColor" />
                        <Star size={20} fill="currentColor" />
                        <Star size={20} fill="currentColor" />
                        <Star size={20} fill="currentColor" />
                        <Star size={20} fill="currentColor" />
                    </div>
                </AnimatedSection>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((review, idx) => (
                        <AnimatedSection key={review.id} delay={idx * 0.1}>
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative h-full flex flex-col">
                                <Quote size={40} className="text-neem-primary/20 absolute top-6 right-6" />

                                <div className="mb-6 flex-grow">
                                    <p className="text-neem-text text-lg italic leading-relaxed">"{review.text}"</p>
                                </div>

                                <div className="flex items-center gap-4 mt-auto">
                                    <div className="w-10 h-10 bg-neem-secondary rounded-full flex items-center justify-center text-neem-text font-bold text-sm">
                                        {review.name.charAt(0)}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-sm text-neem-text">{review.name}</h4>
                                        <p className="text-xs text-neem-muted">{review.location}</p>
                                    </div>
                                    <div className="ml-auto flex gap-0.5">
                                        {[...Array(review.rating)].map((_, i) => (
                                            <Star key={i} size={12} className="fill-neem-primary text-neem-primary" />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </AnimatedSection>
                    ))}
                </div>
            </SectionWrapper>
        </div>
    );
};

export default Testimonials;
