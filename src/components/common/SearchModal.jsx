import React, { useState, useEffect } from 'react';
import { X, Search as SearchIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from '../../data/neemGlowData';

const SearchModal = ({ isOpen, onClose }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);

    useEffect(() => {
        if (searchQuery.trim() === '') {
            setSearchResults([]);
            return;
        }

        const query = searchQuery.toLowerCase();
        const results = products.filter(product =>
            product.name.toLowerCase().includes(query) ||
            product.concern.toLowerCase().includes(query) ||
            product.type.toLowerCase().includes(query)
        );
        setSearchResults(results);
    }, [searchQuery]);

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-start justify-center pt-20">
                {/* Backdrop */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-black/30 backdrop-blur-sm"
                />

                {/* Search Modal */}
                <motion.div
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ type: 'spring', damping: 25 }}
                    className="relative w-full max-w-2xl mx-4 bg-white rounded-2xl shadow-2xl overflow-hidden"
                >
                    {/* Search Input */}
                    <div className="p-6 border-b border-gray-100">
                        <div className="relative">
                            <SearchIcon size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-neem-muted" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search for products, concerns, or categories..."
                                className="w-full pl-12 pr-12 py-4 text-lg border-0 focus:outline-none focus:ring-0"
                                autoFocus
                            />
                            <button
                                onClick={onClose}
                                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 hover:bg-gray-100 rounded-full transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>
                    </div>

                    {/* Search Results */}
                    <div className="max-h-96 overflow-y-auto">
                        {searchQuery.trim() === '' ? (
                            <div className="p-8 text-center text-neem-muted">
                                <SearchIcon size={48} className="mx-auto mb-4 text-gray-300" />
                                <p>Start typing to search products...</p>
                            </div>
                        ) : searchResults.length === 0 ? (
                            <div className="p-8 text-center text-neem-muted">
                                <p className="text-lg mb-2">No results found</p>
                                <p className="text-sm">Try searching for "cleanser", "serum", or "moisturizer"</p>
                            </div>
                        ) : (
                            <div className="p-4">
                                <p className="text-sm text-neem-muted mb-4 px-2">
                                    Found {searchResults.length} {searchResults.length === 1 ? 'product' : 'products'}
                                </p>
                                <div className="space-y-2">
                                    {searchResults.map((product) => (
                                        <div
                                            key={product.id}
                                            className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
                                            onClick={() => {
                                                // Navigate to shop and filter by product
                                                window.location.hash = '#shop';
                                                onClose();
                                            }}
                                        >
                                            {/* Product Image */}
                                            <div className="w-16 h-16 bg-neem-bg rounded-lg overflow-hidden flex-shrink-0">
                                                {product.image && product.image.startsWith('/images/') ? (
                                                    <img
                                                        src={product.image}
                                                        alt={product.name}
                                                        className="w-full h-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center">
                                                        <div className="w-6 h-12 bg-neem-primary/20 rounded-t-full rounded-b-lg"></div>
                                                    </div>
                                                )}
                                            </div>

                                            {/* Product Info */}
                                            <div className="flex-1 min-w-0">
                                                <h3 className="font-semibold text-neem-text truncate">{product.name}</h3>
                                                <p className="text-sm text-neem-muted">{product.concern}</p>
                                            </div>

                                            {/* Price */}
                                            <div className="text-right">
                                                <p className="font-bold text-neem-primary">{product.price}</p>
                                                <p className="text-xs text-neem-muted capitalize">{product.type}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Quick Links */}
                    {searchQuery.trim() === '' && (
                        <div className="p-6 border-t border-gray-100 bg-gray-50">
                            <p className="text-sm font-semibold text-neem-text mb-3">Popular Searches</p>
                            <div className="flex flex-wrap gap-2">
                                {['Cleanser', 'Serum', 'Moisturizer', 'Dry Skin', 'Anti-Aging', 'Sensitive Skin'].map((term) => (
                                    <button
                                        key={term}
                                        onClick={() => setSearchQuery(term)}
                                        className="px-3 py-1 bg-white border border-gray-200 rounded-full text-sm hover:border-neem-primary hover:text-neem-primary transition-colors"
                                    >
                                        {term}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default SearchModal;
