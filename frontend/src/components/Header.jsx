import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { user, logout } = useAuth();
    const { cartItems } = useCart();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <header className="bg-white border-b sticky top-0 z-50">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                    <Link to="/" className="text-2xl font-bold text-indigo-600 tracking-tight">
                        Rent<span className="text-slate-900">Flow</span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center space-x-8">
                        <Link to="/products" className="nav-link">Catalog</Link>
                        {user && <Link to="/my-rentals" className="nav-link">My Rentals</Link>}
                        {user?.role === 'admin' && (
                            <Link to="/admin" className="nav-link flex items-center gap-1">
                                <LayoutDashboard size={18} /> Admin
                            </Link>
                        )}
                        <Link to="/cart" className="relative nav-link">
                            <ShoppingCart size={22} />
                            {cartItems.length > 0 && (
                                <span className="absolute -top-2 -right-2 bg-indigo-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center animate-bounce">
                                    {cartItems.length}
                                </span>
                            )}
                        </Link>
                        {user ? (
                            <div className="flex items-center gap-4 pl-4 border-l">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold uppercase text-xs">
                                        {user.name.charAt(0)}
                                    </div>
                                    <span className="text-sm font-medium text-slate-700">{user.name}</span>
                                </div>
                                <button onClick={handleLogout} className="text-slate-400 hover:text-red-500 transition-colors">
                                    <LogOut size={20} />
                                </button>
                            </div>
                        ) : (
                            <Link to="/login" className="btn-primary py-1.5 px-4 text-sm rounded-full">
                                Login
                            </Link>
                        )}
                    </nav>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center gap-4">
                        <Link to="/cart" className="relative nav-link">
                            <ShoppingCart size={22} />
                        </Link>
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-slate-600 hover:text-indigo-600"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Nav */}
                {isOpen && (
                    <div className="md:hidden pb-4 space-y-2">
                        <Link to="/products" className="block px-4 py-2 hover:bg-slate-50 text-slate-600">Catalog</Link>
                        {user && (
                            <Link to="/my-rentals" className="block px-4 py-2 hover:bg-slate-50 text-slate-600">My Rentals</Link>
                        )}
                        {user?.role === 'admin' && (
                            <Link to="/admin" className="block px-4 py-2 hover:bg-slate-50 text-slate-600">Admin Dashboard</Link>
                        )}
                        {!user && (
                            <Link to="/login" className="block px-4 py-2 text-indigo-600 font-semibold">Login</Link>
                        )}
                        {user && (
                            <button
                                onClick={handleLogout}
                                className="w-full text-left px-4 py-2 text-red-600 font-semibold"
                            >
                                Logout
                            </button>
                        )}
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;
