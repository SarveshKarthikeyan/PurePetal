
import React from 'react';

const SectionWrapper = ({ children, id, className = "" }) => {
    return (
        <section id={id} className={`py-16 md:py-24 px-4 md:px-8 mx-auto max-w-7xl ${className}`}>
            {children}
        </section>
    );
};

export default SectionWrapper;
