import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-400 pt-20 pb-10">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    <div className="space-y-6">
                        <Link to="/" className="text-2xl font-bold text-white tracking-tight">
                            Rent<span className="text-indigo-500">Flow</span>
                        </Link>
                        <p className="text-sm leading-relaxed">
                            Premium furniture and electronics rental marketplace. We provide flexible solutions for modern living, delivering quality items directly to your door.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all"><Facebook size={18} /></a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all"><Instagram size={18} /></a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all"><Twitter size={18} /></a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Quick Links</h4>
                        <ul className="space-y-4 text-sm">
                            <li><Link to="/products" className="hover:text-indigo-400 transition-colors">All Products</Link></li>
                            <li><Link to="/products?category=Furniture" className="hover:text-indigo-400 transition-colors">Furniture Catalog</Link></li>
                            <li><Link to="/products?category=Electronics" className="hover:text-indigo-400 transition-colors">Tech & Gadgets</Link></li>
                            <li><Link to="/about" className="hover:text-indigo-400 transition-colors">How it Works</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Support</h4>
                        <ul className="space-y-4 text-sm">
                            <li><a href="#" className="hover:text-indigo-400 transition-colors">Rental Policy</a></li>
                            <li><a href="#" className="hover:text-indigo-400 transition-colors">Protection Plan</a></li>
                            <li><a href="#" className="hover:text-indigo-400 transition-colors">FAQs</a></li>
                            <li><a href="#" className="hover:text-indigo-400 transition-colors">Contact Us</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Contact Info</h4>
                        <ul className="space-y-4 text-sm">
                            <li className="flex items-start gap-3">
                                <MapPin size={18} className="text-indigo-500 flex-shrink-0" />
                                <span>123 Rental Blvd, Suite 100<br />New York, NY 10001</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={18} className="text-indigo-500" />
                                <span>+1 (555) 000-RENT</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={18} className="text-indigo-500" />
                                <span>hello@rentflow.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium uppercase tracking-widest text-slate-500">
                    <p>© 2026 RentFlow Marketplace. All rights reserved.</p>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
