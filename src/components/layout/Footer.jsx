
import React from 'react';
import { Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
    return (
        <footer id="footer" className="bg-white border-t border-gray-100 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

                    {/* Brand Column */}
                    <div className="col-span-1">
                        <span className="text-2xl font-bold tracking-tight text-neem-primary-dark block mb-4">PurePetal</span>
                        <p className="text-neem-muted text-sm leading-relaxed mb-6">
                            Pure, natural skincare rooted in tradition and backed by science.
                        </p>
                        <div className="flex gap-4 text-neem-muted">
                            <a
                                href="https://www.instagram.com/alloyedtech?igsh=bTMya294bDducHYw"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-neem-primary cursor-pointer transition-colors"
                            >
                                <Instagram size={20} />
                            </a>
                            <Facebook size={20} className="hover:text-neem-primary cursor-pointer transition-colors" />
                            <Twitter size={20} className="hover:text-neem-primary cursor-pointer transition-colors" />
                        </div>
                    </div>

                    {/* Links Columns */}
                    <div>
                        <h4 className="font-bold mb-4 text-neem-text">Shop</h4>
                        <ul className="space-y-3 text-sm text-neem-muted">
                            <li className="hover:text-neem-primary cursor-pointer transition-colors">All Products</li>
                            <li className="hover:text-neem-primary cursor-pointer transition-colors">Best Sellers</li>
                            <li className="hover:text-neem-primary cursor-pointer transition-colors">New Arrivals</li>
                            <li className="hover:text-neem-primary cursor-pointer transition-colors">Gift Sets</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4 text-neem-text">Help</h4>
                        <ul className="space-y-3 text-sm text-neem-muted">
                            <li className="hover:text-neem-primary cursor-pointer transition-colors">FAQ</li>
                            <li className="hover:text-neem-primary cursor-pointer transition-colors">Shipping & Returns</li>
                            <li className="hover:text-neem-primary cursor-pointer transition-colors">Track Order</li>
                            <li className="hover:text-neem-primary cursor-pointer transition-colors">Contact Us</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4 text-neem-text">About</h4>
                        <ul className="space-y-3 text-sm text-neem-muted">
                            <li className="hover:text-neem-primary cursor-pointer transition-colors">Our Story</li>
                            <li className="hover:text-neem-primary cursor-pointer transition-colors">Ingredients</li>
                            <li className="hover:text-neem-primary cursor-pointer transition-colors">Blog</li>
                            <li className="hover:text-neem-primary cursor-pointer transition-colors">Careers</li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-neem-muted">
                    <p>&copy; {new Date().getFullYear()} PurePetal Skincare. All rights reserved.</p>
                    <div className="flex gap-6">
                        <span className="cursor-pointer hover:text-neem-text">Privacy Policy</span>
                        <span className="cursor-pointer hover:text-neem-text">Terms of Service</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
