
import React from 'react';
import { Shield, Leaf, Droplets, Flag } from 'lucide-react';
import { trustBadges } from '../../data/neemGlowData';
import AnimatedSection from '../common/AnimatedSection';

const iconMap = {
    shield: Shield,
    leaf: Leaf,
    drop: Droplets,
    flag: Flag,
};

const TrustBar = () => {
    return (
        <div className="bg-neem-secondary/30 border-y border-neem-secondary overflow-hidden">
            <AnimatedSection className="max-w-7xl mx-auto px-4 py-6">
                <div className="flex flex-wrap justify-center md:justify-between items-center gap-4 md:gap-8">
                    {trustBadges.map((badge, idx) => {
                        const Icon = iconMap[badge.icon] || Leaf;
                        return (
                            <div key={idx} className="flex items-center gap-2 text-neem-muted/80 font-medium text-sm md:text-base px-4 py-2 bg-white/50 backdrop-blur-sm rounded-full shadow-sm hover:shadow-md transition-shadow cursor-default">
                                <Icon size={16} className="text-neem-primary-dark" />
                                <span>{badge.text}</span>
                            </div>
                        );
                    })}
                </div>
            </AnimatedSection>
        </div>
    );
};

export default TrustBar;
