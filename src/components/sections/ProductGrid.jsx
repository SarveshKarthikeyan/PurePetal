
import React, { useState, useEffect } from 'react';
import { Star, ShoppingBag, Heart } from 'lucide-react';
import { products } from '../../data/neemGlowData';
import SectionWrapper from '../common/SectionWrapper';
import AnimatedSection from '../common/AnimatedSection';
import { motion } from 'framer-motion';
import { useShop } from '../../context/ShopContext';

const ProductGrid = () => {
    const [activeType, setActiveType] = useState('all');
    const [activeConcern, setActiveConcern] = useState('all');
    const [showAll, setShowAll] = useState(false);
    const { addToWishlist, removeFromWishlist, isInWishlist, addToCart } = useShop();

    // Read concern from URL hash on mount and when hash changes
    useEffect(() => {
        const updateConcernFromHash = () => {
            const hash = window.location.hash;
            if (hash.includes('concern=')) {
                const concernParam = hash.split('concern=')[1]?.split('&')[0];
                if (concernParam) {
                    setActiveConcern(decodeURIComponent(concernParam.replace(/\+/g, ' ')));
                }
            } else if (hash === '#shop') {
                // Reset concern filter when navigating to shop without concern parameter
                setActiveConcern('all');
            }
        };

        // Run on mount
        updateConcernFromHash();

        // Listen for hash changes
        window.addEventListener('hashchange', updateConcernFromHash);

        return () => {
            window.removeEventListener('hashchange', updateConcernFromHash);
        };
    }, []);

    // Filter products by both type and concern
    const filteredProducts = products.filter(product => {
        const typeMatch = activeType === 'all' || product.type === activeType;
        const concernMatch = activeConcern === 'all' || product.concern === activeConcern;
        return typeMatch && concernMatch;
    });

    // Limit display to 4 products unless showAll is true
    const displayedProducts = showAll ? filteredProducts : filteredProducts.slice(0, 4);

    return (
        <div id="shop" className="bg-white">
            <SectionWrapper>
                <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
                    <AnimatedSection>
                        <h2 className="text-3xl md:text-4xl font-bold mb-2">Best Sellers</h2>
                        <p className="text-neem-muted">Our most loved rituals for radiant skin.</p>
                    </AnimatedSection>

                    <AnimatedSection delay={0.1} className="w-full md:w-auto overflow-x-auto hide-scrollbar">
                        <div className="flex gap-2">
                            {['all', 'cleanser', 'serum', 'moisturizer'].map(type => (
                                <button
                                    key={type}
                                    onClick={() => setActiveType(type)}
                                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${activeType === type
                                        ? 'bg-neem-primary text-white'
                                        : 'bg-gray-100 text-neem-muted hover:bg-gray-200'
                                        }`}
                                >
                                    {type === 'all' ? 'All' : type.charAt(0).toUpperCase() + type.slice(1) + 's'}
                                </button>
                            ))}
                        </div>
                    </AnimatedSection>
                </div>

                {/* Active Concern Filter Display */}
                {activeConcern !== 'all' && (
                    <div className="mb-6 flex items-center gap-3">
                        <span className="text-sm text-neem-muted">Filtered by concern:</span>
                        <span className="px-4 py-2 bg-neem-primary/10 text-neem-primary-dark rounded-full text-sm font-medium flex items-center gap-2">
                            {activeConcern}
                            <button
                                onClick={() => setActiveConcern('all')}
                                className="hover:text-neem-primary"
                                aria-label="Clear concern filter"
                            >
                                ×
                            </button>
                        </span>
                    </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {displayedProducts.map((product, idx) => (
                        <AnimatedSection key={product.id} delay={idx * 0.1}>
                            <div className="group">
                                {/* Image Container */}
                                <div className="relative aspect-[4/5] bg-neem-bg rounded-2xl overflow-hidden mb-4">
                                    {product.image && product.image.startsWith('/images/') ? (
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <>
                                            {/* Placeholder Image */}
                                            <div className="absolute inset-4 bg-white/50 rounded-xl flex items-center justify-center shadow-inner">
                                                <div className="text-neem-primary/20">
                                                    {/* Generic Bottle Shape */}
                                                    <div className="w-16 h-32 bg-current rounded-t-full rounded-b-xl mx-auto"></div>
                                                </div>
                                            </div>
                                        </>
                                    )}

                                    {/* Badge */}
                                    {idx === 0 && <span className="absolute top-3 left-3 bg-neem-secondary text-neem-text text-xs font-bold px-2 py-1 rounded">Bestseller</span>}

                                    {/* Heart Icon - Wishlist */}
                                    <motion.button
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                        onClick={() => {
                                            if (isInWishlist(product.id)) {
                                                removeFromWishlist(product.id);
                                            } else {
                                                addToWishlist(product);
                                            }
                                        }}
                                        className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-lg transition-colors z-10"
                                        title={isInWishlist(product.id) ? "Remove from wishlist" : "Add to wishlist"}
                                    >
                                        <Heart
                                            size={20}
                                            className={isInWishlist(product.id) ? "fill-red-500 text-red-500" : "text-neem-text"}
                                        />
                                    </motion.button>
                                </div>

                                {/* Content */}
                                <div>
                                    <div className="flex justify-between items-start mb-1">
                                        <h3 className="font-bold text-neem-text group-hover:text-neem-primary transition-colors cursor-pointer">{product.name}</h3>
                                        <span className="font-semibold text-neem-text">{product.price}</span>
                                    </div>
                                    <p className="text-neem-muted text-sm mb-2">{product.concern}</p>

                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-1">
                                            <Star size={14} className="fill-neem-primary text-neem-primary" />
                                            <span className="text-sm font-medium">{product.rating}</span>
                                        </div>

                                        <button
                                            onClick={() => addToCart(product)}
                                            className="text-sm font-semibold text-neem-primary-dark border-b border-transparent hover:border-neem-primary-dark transition-all flex items-center gap-1"
                                        >
                                            Add to Bag
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </AnimatedSection>
                    ))}
                </div>

                {/* View More/Less Button */}
                {filteredProducts.length > 4 && (
                    <div className="mt-12 text-center">
                        <button
                            onClick={() => setShowAll(!showAll)}
                            className="px-8 py-3 border border-neem-muted/30 text-neem-text font-medium rounded-full hover:bg-neem-text hover:text-white transition-all"
                        >
                            {showAll ? 'View Less' : `View All Products (${filteredProducts.length})`}
                        </button>
                    </div>
                )}
            </SectionWrapper>
        </div>
    );
};

export default ProductGrid;
