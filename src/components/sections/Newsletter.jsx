import React, { useState } from 'react';
import SectionWrapper from '../common/SectionWrapper';
import AnimatedSection from '../common/AnimatedSection';
import { useToast } from '../../context/ToastContext';

const Newsletter = () => {
    const [email, setEmail] = useState('');
    const [isChecked, setIsChecked] = useState(false);
    const { showToast } = useToast();

    const handleSubmit = (e) => {
        e.preventDefault();

        // Check if checkbox is ticked
        if (!isChecked) {
            showToast('⚠️ Please agree to receive emails from PurePetal to subscribe.');
            return;
        }

        // Check if email is provided
        if (!email.trim()) {
            showToast('⚠️ Please enter your email address.');
            return;
        }

        // Success message
        showToast('🎉 Thank you for subscribing! Check your inbox for your 10% discount code.');

        // Reset form
        setEmail('');
        setIsChecked(false);
    };

    return (
        <SectionWrapper className="!py-24">
            <AnimatedSection className="max-w-3xl mx-auto bg-neem-primary/10 rounded-3xl p-8 md:p-12 text-center border border-neem-primary/20">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-neem-text">Get 10% Off Your First Order</h2>
                <p className="text-neem-muted mb-8 max-w-lg mx-auto">
                    Join our community for skincare tips, new arrivals, and exclusive offers. Unsubscribe at any time.
                </p>

                <form className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto mb-4" onSubmit={handleSubmit}>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        className="flex-1 px-6 py-3 rounded-full border border-neem-secondary focus:outline-none focus:border-neem-primary focus:ring-1 focus:ring-neem-primary bg-white transition-all"
                    />
                    <button
                        type="submit"
                        className="px-8 py-3 bg-neem-primary text-white font-bold rounded-full hover:bg-neem-primary-dark transition-colors shadow-md"
                    >
                        Subscribe
                    </button>
                </form>

                <div className="flex items-center justify-center gap-2 text-sm text-neem-muted">
                    <input
                        type="checkbox"
                        id="terms"
                        checked={isChecked}
                        onChange={(e) => setIsChecked(e.target.checked)}
                        className="rounded border-gray-300 text-neem-primary focus:ring-neem-primary cursor-pointer"
                    />
                    <label htmlFor="terms" className="cursor-pointer">I agree to receive emails from PurePetal</label>
                </div>
            </AnimatedSection>
        </SectionWrapper>
    );
};

export default Newsletter;
