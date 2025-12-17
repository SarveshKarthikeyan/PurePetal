
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag, Search, Heart, User } from 'lucide-react';
import { navLinks } from '../../data/neemGlowData';
import { useShop } from '../../context/ShopContext';
import WishlistModal from '../common/WishlistModal';
import CartModal from '../common/CartModal';
import LoginModal from '../common/LoginModal';
import SearchModal from '../common/SearchModal';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [wishlistOpen, setWishlistOpen] = useState(false);
    const [cartOpen, setCartOpen] = useState(false);
    const [loginOpen, setLoginOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const { wishlistCount, cartCount } = useShop();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToFooter = () => {
        const footer = document.getElementById('footer');
        if (footer) {
            footer.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <>
            <nav className={`fixed top-0 w-full z-50 transition-all duration-300 group ${scrolled ? 'bg-pink-100/70 backdrop-blur-md shadow-lg border-b border-pink-200' : 'bg-pink-100/50 backdrop-blur-sm shadow-md'} hover:shadow-xl`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                        {/* Logo */}
                        <div className="flex-shrink-0 flex items-center">
                            <a href="/" className="text-2xl font-semibold tracking-tight text-neem-primary-dark">PurePetal</a>
                        </div>

                        {/* Desktop Nav */}
                        <div className="hidden md:flex space-x-8">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.name === 'Contact' ? '#footer' : link.href}
                                    onClick={link.name === 'Contact' ? (e) => { e.preventDefault(); scrollToFooter(); } : undefined}
                                    className="text-neem-text hover:text-neem-primary transition-colors text-sm font-medium"
                                >
                                    {link.name}
                                </a>
                            ))}
                        </div>

                        {/* Icons */}
                        <div className="hidden md:flex items-center space-x-6 text-neem-text">
                            <button
                                onClick={() => setSearchOpen(true)}
                                className="hover:text-neem-primary transition-colors"
                            >
                                <Search size={20} />
                            </button>

                            {/* Wishlist */}
                            <button
                                onClick={() => setWishlistOpen(true)}
                                className="hover:text-neem-primary transition-colors relative"
                            >
                                <Heart size={20} />
                                {wishlistCount > 0 && (
                                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                                        {wishlistCount}
                                    </span>
                                )}
                            </button>

                            {/* Cart */}
                            <button
                                onClick={() => setCartOpen(true)}
                                className="hover:text-neem-primary transition-colors relative"
                            >
                                <ShoppingBag size={20} />
                                {cartCount > 0 && (
                                    <span className="absolute -top-1 -right-1 bg-neem-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                                        {cartCount}
                                    </span>
                                )}
                            </button>


                            <button
                                onClick={() => setLoginOpen(true)}
                                className="hover:text-neem-primary transition-colors flex items-center gap-1 text-sm font-medium"
                            >
                                <User size={20} />
                            </button>
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="md:hidden flex items-center">
                            <button onClick={() => setIsOpen(!isOpen)} className="text-neem-text focus:outline-none">
                                {isOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
                        >
                            <div className="px-4 pt-2 pb-6 space-y-2">
                                {navLinks.map((link) => (
                                    <a
                                        key={link.name}
                                        href={link.name === 'Contact' ? '#footer' : link.href}
                                        onClick={(e) => {
                                            setIsOpen(false);
                                            if (link.name === 'Contact') {
                                                e.preventDefault();
                                                scrollToFooter();
                                            }
                                        }}
                                        className="block px-3 py-2 text-base font-medium text-neem-text hover:text-neem-primary hover:bg-gray-50 rounded-md"
                                    >
                                        {link.name}
                                    </a>
                                ))}
                                <div className="mt-4 pt-4 border-t border-gray-100 flex justify-around">
                                    <button className="p-2 text-neem-text"><Search size={20} /></button>
                                    <button
                                        onClick={() => { setWishlistOpen(true); setIsOpen(false); }}
                                        className="p-2 text-neem-text relative"
                                    >
                                        <Heart size={20} />
                                        {wishlistCount > 0 && (
                                            <span className="absolute top-1 right-1 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                                                {wishlistCount}
                                            </span>
                                        )}
                                    </button>
                                    <button
                                        onClick={() => { setCartOpen(true); setIsOpen(false); }}
                                        className="p-2 text-neem-text relative"
                                    >
                                        <ShoppingBag size={20} />
                                        {cartCount > 0 && (
                                            <span className="absolute top-1 right-1 bg-neem-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                                                {cartCount}
                                            </span>
                                        )}
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>

            {/* Modals */}
            <WishlistModal isOpen={wishlistOpen} onClose={() => setWishlistOpen(false)} />
            <CartModal isOpen={cartOpen} onClose={() => setCartOpen(false)} />
            <LoginModal isOpen={loginOpen} onClose={() => setLoginOpen(false)} />
            <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
        </>
    );
};

export default Navbar;
