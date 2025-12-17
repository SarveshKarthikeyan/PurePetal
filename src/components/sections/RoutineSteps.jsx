
import React from 'react';
import { Droplet, Sparkles, Sun } from 'lucide-react';
import { routineSteps } from '../../data/neemGlowData';
import SectionWrapper from '../common/SectionWrapper';
import AnimatedSection from '../common/AnimatedSection';

const iconMap = {
    droplet: Droplet,
    sparkles: Sparkles,
    sun: Sun,
};

const RoutineSteps = () => {
    return (
        <div className="bg-neem-bg border-t border-neem-secondary/50">
            <SectionWrapper id="routine">
                <AnimatedSection className="text-center mb-16">
                    <h2 className="text-3xl font-bold mb-4">A Simple 3-Step Ritual</h2>
                    <p className="text-neem-muted">Skincare doesn’t have to be complicated.</p>
                </AnimatedSection>

                <div className="relative">
                    {/* Connector Line (Desktop) */}
                    <div className="hidden md:block absolute top-[2.5rem] left-[16%] right-[16%] h-[2px] bg-neem-secondary -z-10"></div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                        {routineSteps.map((step, idx) => {
                            const Icon = iconMap[step.icon];
                            return (
                                <AnimatedSection key={step.step} delay={idx * 0.2} className="relative bg-neem-bg md:bg-transparent p-4">
                                    <div className="w-20 h-20 mx-auto bg-white rounded-full shadow-sm border border-neem-secondary flex items-center justify-center mb-6 relative z-10">
                                        <Icon size={32} className="text-neem-primary" />
                                        <span className="absolute -top-2 -right-2 w-8 h-8 bg-neem-primary-dark text-white rounded-full flex items-center justify-center text-sm font-bold shadow-md">
                                            {step.step}
                                        </span>
                                    </div>

                                    <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                                    <p className="text-neem-muted leading-relaxed px-4">
                                        {step.desc}
                                    </p>
                                </AnimatedSection>
                            );
                        })}
                    </div>
                </div>
            </SectionWrapper>
        </div>
    );
};

export default RoutineSteps;
