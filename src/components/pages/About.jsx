import React from 'react';
import { Leaf, Heart, Sparkles, Globe } from 'lucide-react';
import SectionWrapper from '../common/SectionWrapper';
import AnimatedSection from '../common/AnimatedSection';

const About = () => {
    return (
        <div className="pt-20">
            {/* Hero Section */}
            <SectionWrapper className="bg-gradient-to-br from-neem-bg to-neem-secondary/20">
                <AnimatedSection>
                    <div className="text-center max-w-3xl mx-auto py-16">
                        <h1 className="text-5xl md:text-6xl font-bold text-neem-primary-dark mb-6">
                            About PurePetal
                        </h1>
                        <p className="text-xl text-neem-muted leading-relaxed">
                            Where ancient wisdom meets modern science to create skincare that truly cares.
                        </p>
                    </div>
                </AnimatedSection>
            </SectionWrapper>

            {/* Our Story */}
            <SectionWrapper>
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <AnimatedSection>
                        <div>
                            <h2 className="text-4xl font-bold text-neem-primary-dark mb-6">Our Story</h2>
                            <div className="space-y-4 text-neem-muted leading-relaxed">
                                <p>
                                    PurePetal was born from a simple belief: skincare should be pure, effective, and rooted in nature's wisdom. Our journey began in the heart of traditional botanical gardens, where we discovered the incredible power of natural ingredients.
                                </p>
                                <p>
                                    Founded by skincare enthusiasts and botanical experts, we've dedicated ourselves to creating products that honor both ancient traditions and modern scientific research. Every formula is a testament to our commitment to purity, efficacy, and sustainability.
                                </p>
                                <p>
                                    Today, PurePetal stands as a bridge between time-tested natural remedies and cutting-edge skincare science, bringing you products that are as gentle as they are transformative.
                                </p>
                            </div>
                        </div>
                    </AnimatedSection>

                    <AnimatedSection delay={0.2}>
                        <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl">
                            <div className="absolute inset-0 bg-gradient-to-br from-neem-primary/20 to-neem-secondary/30"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-center">
                                    <Leaf size={80} className="text-neem-primary mx-auto mb-4" />
                                    <p className="text-2xl font-bold text-neem-primary-dark">Pure. Natural. Effective.</p>
                                </div>
                            </div>
                        </div>
                    </AnimatedSection>
                </div>
            </SectionWrapper>

            {/* Our Values */}
            <SectionWrapper className="bg-neem-bg">
                <AnimatedSection>
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-neem-primary-dark mb-4">Our Values</h2>
                        <p className="text-neem-muted max-w-2xl mx-auto">
                            These principles guide everything we do, from sourcing ingredients to crafting formulas.
                        </p>
                    </div>
                </AnimatedSection>

                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        {
                            icon: Leaf,
                            title: 'Natural Purity',
                            description: 'We source only the finest botanical ingredients, ensuring every product is free from harmful chemicals and synthetic additives.'
                        },
                        {
                            icon: Sparkles,
                            title: 'Scientific Excellence',
                            description: 'Our formulas are backed by rigorous research, combining traditional wisdom with modern dermatological science.'
                        },
                        {
                            icon: Heart,
                            title: 'Ethical Care',
                            description: 'We believe in cruelty-free practices, sustainable sourcing, and giving back to the communities that support us.'
                        }
                    ].map((value, idx) => (
                        <AnimatedSection key={value.title} delay={idx * 0.1}>
                            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
                                <value.icon size={40} className="text-neem-primary mb-4" />
                                <h3 className="text-xl font-bold text-neem-text mb-3">{value.title}</h3>
                                <p className="text-neem-muted leading-relaxed">{value.description}</p>
                            </div>
                        </AnimatedSection>
                    ))}
                </div>
            </SectionWrapper>

            {/* Ingredient Philosophy */}
            <SectionWrapper>
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <AnimatedSection>
                        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                            <div className="absolute inset-0 bg-gradient-to-br from-green-100 to-yellow-50"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="grid grid-cols-2 gap-4 p-8">
                                    {[Leaf, Sparkles, Heart, Globe].map((Icon, i) => (
                                        <div key={i} className="bg-white/80 backdrop-blur-sm p-6 rounded-xl flex items-center justify-center">
                                            <Icon size={32} className="text-neem-primary" />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </AnimatedSection>

                    <AnimatedSection delay={0.2}>
                        <div>
                            <h2 className="text-4xl font-bold text-neem-primary-dark mb-6">Our Ingredient Philosophy</h2>
                            <div className="space-y-4 text-neem-muted leading-relaxed">
                                <p>
                                    Every ingredient in our products is carefully selected for its proven benefits and purity. We believe in transparency, which is why we source from trusted suppliers and maintain complete traceability.
                                </p>
                                <p>
                                    From nourishing botanical oils to powerful plant extracts, each component serves a purpose. We never use fillers, harsh chemicals, or unnecessary additives. What you see on the label is exactly what you get – pure, potent, and purposeful.
                                </p>
                                <div className="bg-neem-secondary/20 p-6 rounded-xl mt-6">
                                    <h4 className="font-bold text-neem-text mb-2">Our Promise</h4>
                                    <ul className="space-y-2 text-sm">
                                        <li>✓ 100% Natural Ingredients</li>
                                        <li>✓ Cruelty-Free & Vegan</li>
                                        <li>✓ Sustainably Sourced</li>
                                        <li>✓ Dermatologically Tested</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </AnimatedSection>
                </div>
            </SectionWrapper>

            {/* Sustainability */}
            <SectionWrapper className="bg-neem-bg">
                <AnimatedSection>
                    <div className="text-center max-w-3xl mx-auto">
                        <Globe size={60} className="text-neem-primary mx-auto mb-6" />
                        <h2 className="text-4xl font-bold text-neem-primary-dark mb-6">Committed to Sustainability</h2>
                        <p className="text-neem-muted leading-relaxed mb-8">
                            We believe that beautiful skin shouldn't come at the cost of our planet. That's why we're committed to sustainable practices at every step – from eco-friendly packaging to carbon-neutral shipping.
                        </p>
                        <div className="grid md:grid-cols-3 gap-6 text-left">
                            {[
                                { title: 'Recyclable Packaging', desc: 'All our containers are 100% recyclable and made from post-consumer materials.' },
                                { title: 'Zero Waste Goal', desc: 'We\'re working towards zero waste in our production facilities by 2025.' },
                                { title: 'Community Support', desc: 'We partner with local communities to ensure fair trade and sustainable harvesting.' }
                            ].map((item, idx) => (
                                <div key={idx} className="bg-white p-6 rounded-xl shadow-md">
                                    <h4 className="font-bold text-neem-text mb-2">{item.title}</h4>
                                    <p className="text-sm text-neem-muted">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </AnimatedSection>
            </SectionWrapper>

            {/* CTA Section */}
            <SectionWrapper>
                <AnimatedSection>
                    <div className="text-center bg-gradient-to-r from-neem-primary to-neem-secondary rounded-2xl p-12 text-white">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Join the PurePetal Family</h2>
                        <p className="text-lg mb-8 opacity-90">
                            Experience the difference that pure, natural skincare can make.
                        </p>
                        <a
                            href="#shop"
                            className="inline-block bg-white text-neem-primary px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors shadow-lg"
                        >
                            Shop Now
                        </a>
                    </div>
                </AnimatedSection>
            </SectionWrapper>
        </div>
    );
};

export default About;
