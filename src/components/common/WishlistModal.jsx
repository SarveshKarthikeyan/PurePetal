import React from 'react';
import { X, Heart, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShop } from '../../context/ShopContext';

const WishlistModal = ({ isOpen, onClose }) => {
    const { wishlist, removeFromWishlist, addToCart } = useShop();

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-start justify-end">
                {/* Backdrop */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-black/30"
                />

                {/* Modal */}
                <motion.div
                    initial={{ x: '100%' }}
                    animate={{ x: 0 }}
                    exit={{ x: '100%' }}
                    transition={{ type: 'spring', damping: 25 }}
                    className="relative w-full max-w-md h-screen bg-white shadow-2xl overflow-y-auto"
                >
                    {/* Header */}
                    <div className="sticky top-0 bg-white border-b border-gray-100 p-6 flex items-center justify-between z-10">
                        <div className="flex items-center gap-2">
                            <Heart size={20} className="text-neem-primary" />
                            <h2 className="text-xl font-bold">Wishlist</h2>
                            <span className="text-sm text-neem-muted">({wishlist.length})</span>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                        {wishlist.length === 0 ? (
                            <div className="text-center py-12">
                                <Heart size={48} className="mx-auto text-gray-300 mb-4" />
                                <p className="text-neem-muted text-lg">No liked products</p>
                                <p className="text-sm text-neem-muted/70 mt-2">
                                    Start adding products to your wishlist!
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {wishlist.map((product) => (
                                    <div
                                        key={product.id}
                                        className="flex gap-4 p-4 border border-gray-100 rounded-xl hover:shadow-md transition-shadow"
                                    >
                                        {/* Image */}
                                        <div className="w-20 h-20 bg-neem-bg rounded-lg overflow-hidden flex-shrink-0">
                                            {product.image && product.image.startsWith('/images/') ? (
                                                <img
                                                    src={product.image}
                                                    alt={product.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center">
                                                    <div className="w-8 h-16 bg-neem-primary/20 rounded-t-full rounded-b-lg"></div>
                                                </div>
                                            )}
                                        </div>

                                        {/* Details */}
                                        <div className="flex-1 min-w-0">
                                            <h3 className="font-semibold text-sm mb-1 truncate">{product.name}</h3>
                                            <p className="text-xs text-neem-muted mb-2">{product.concern}</p>
                                            <div className="flex items-center justify-between">
                                                <span className="font-bold text-neem-primary">{product.price}</span>
                                                <button
                                                    onClick={() => {
                                                        addToCart(product);
                                                        removeFromWishlist(product.id);
                                                    }}
                                                    className="text-xs font-semibold text-neem-primary-dark hover:text-neem-primary transition-colors flex items-center gap-1"
                                                >
                                                    <ShoppingBag size={14} />
                                                    Add to Bag
                                                </button>
                                            </div>
                                        </div>

                                        {/* Remove Button */}
                                        <button
                                            onClick={() => removeFromWishlist(product.id)}
                                            className="p-2 hover:bg-red-50 rounded-full transition-colors self-start"
                                            title="Remove from wishlist"
                                        >
                                            <X size={16} className="text-red-500" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default WishlistModal;
