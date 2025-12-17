import React from 'react';
import { X, ShoppingBag, Plus, Minus, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShop } from '../../context/ShopContext';
import { useToast } from '../../context/ToastContext';

const CartModal = ({ isOpen, onClose }) => {
    const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } = useShop();
    const { showToast } = useToast();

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
                    className="relative w-full max-w-md h-screen bg-white shadow-2xl overflow-y-auto flex flex-col"
                >
                    {/* Header */}
                    <div className="sticky top-0 bg-white border-b border-gray-100 p-6 flex items-center justify-between z-10">
                        <div className="flex items-center gap-2">
                            <ShoppingBag size={20} className="text-neem-primary" />
                            <h2 className="text-xl font-bold">Shopping Bag</h2>
                            <span className="text-sm text-neem-muted">({cart.reduce((sum, item) => sum + item.quantity, 0)})</span>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* Content */}
                    <div className="flex-1 p-6">
                        {cart.length === 0 ? (
                            <div className="text-center py-12">
                                <ShoppingBag size={48} className="mx-auto text-gray-300 mb-4" />
                                <p className="text-neem-muted text-lg">Your bag is empty</p>
                                <p className="text-sm text-neem-muted/70 mt-2">
                                    Add products to start shopping!
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {cart.map((item) => (
                                    <div
                                        key={item.id}
                                        className="flex gap-4 p-4 border border-gray-100 rounded-xl hover:shadow-md transition-shadow"
                                    >
                                        {/* Image */}
                                        <div className="w-20 h-20 bg-neem-bg rounded-lg overflow-hidden flex-shrink-0">
                                            {item.image && item.image.startsWith('/images/') ? (
                                                <img
                                                    src={item.image}
                                                    alt={item.name}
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
                                            <h3 className="font-semibold text-sm mb-1 truncate">{item.name}</h3>
                                            <p className="text-xs text-neem-muted mb-2">{item.concern}</p>
                                            <div className="flex items-center justify-between">
                                                <span className="font-bold text-neem-primary">{item.price}</span>

                                                {/* Quantity Controls */}
                                                <div className="flex items-center gap-2 bg-gray-50 rounded-full px-2 py-1">
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                        className="p-1 hover:bg-white rounded-full transition-colors"
                                                    >
                                                        <Minus size={12} />
                                                    </button>
                                                    <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                        className="p-1 hover:bg-white rounded-full transition-colors"
                                                    >
                                                        <Plus size={12} />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Remove Button */}
                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            className="p-2 hover:bg-red-50 rounded-full transition-colors self-start"
                                            title="Remove from cart"
                                        >
                                            <Trash2 size={16} className="text-red-500" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Footer - Total */}
                    {cart.length > 0 && (
                        <div className="sticky bottom-0 bg-white border-t border-gray-100 p-6">
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-lg font-semibold">Total</span>
                                <span className="text-2xl font-bold text-neem-primary">
                                    ₹{getCartTotal().toLocaleString('en-IN')}
                                </span>
                            </div>
                            <button
                                onClick={() => {
                                    showToast('🛍️ Proceeding to checkout! Your order is being processed. Thank you for shopping with PurePetal!');
                                    clearCart();
                                    onClose();
                                }}
                                className="w-full bg-neem-primary text-white py-3 rounded-full font-semibold hover:bg-neem-primary-dark transition-colors"
                            >
                                Proceed to Checkout
                            </button>
                        </div>
                    )}
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default CartModal;
