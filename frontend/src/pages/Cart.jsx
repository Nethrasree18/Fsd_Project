import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight, Calendar, Info } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

const Cart = () => {
    const { cartItems, removeFromCart, clearCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const subtotal = cartItems.reduce((acc, item) => acc + (item.product.pricePerDay * item.days), 0);

    const handleCheckout = async () => {
        if (!user) {
            navigate('/login');
            return;
        }

        setLoading(true);
        setError('');
        try {
            // Create rentals for each item
            for (const item of cartItems) {
                await api.post('/rentals', {
                    productId: item.product._id,
                    startDate: item.startDate,
                    endDate: item.endDate,
                    totalCost: item.product.pricePerDay * item.days
                });
            }
            clearCart();
            navigate('/my-rentals');
        } catch (err) {
            setError('Failed to process checkout. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (cartItems.length === 0) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-8 text-slate-300">
                    <ShoppingBag size={48} />
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Your cart is empty</h2>
                <p className="text-slate-500 mb-10 max-w-md mx-auto">Looks like you haven't added anything to your cart yet. Browse our catalog to find something you like!</p>
                <Link to="/products" className="btn-primary inline-flex px-10 py-4 rounded-2xl">
                    Browse Products
                </Link>
            </div>
        );
    }

    return (
        <div className="bg-slate-50 min-h-screen pb-20">
            <div className="container mx-auto px-4 pt-12">
                <h1 className="text-4xl font-extrabold text-slate-900 mb-10">Shopping Cart</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-6">
                        {cartItems.map((item) => (
                            <div key={item.product._id} className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm flex flex-col md:flex-row gap-6 items-center">
                                <div className="w-32 h-32 rounded-2xl overflow-hidden bg-slate-50 flex-shrink-0">
                                    <img src={item.product.images[0]} className="w-full h-full object-cover" alt={item.product.name} />
                                </div>

                                <div className="flex-grow text-center md:text-left">
                                    <h3 className="text-xl font-bold text-slate-900 mb-2">{item.product.name}</h3>
                                    <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-slate-500 font-medium mb-4">
                                        <div className="flex items-center gap-1.5">
                                            <Calendar size={16} className="text-indigo-500" />
                                            <span>{new Date(item.startDate).toLocaleDateString()} - {new Date(item.endDate).toLocaleDateString()}</span>
                                        </div>
                                        <div className="w-1 h-1 rounded-full bg-slate-300 self-center" />
                                        <span>{item.days} Days Rental</span>
                                    </div>
                                    <p className="text-indigo-600 font-bold">${item.product.pricePerDay} <span className="text-xs text-slate-400">/ day</span></p>
                                </div>

                                <div className="flex items-center gap-6">
                                    <div className="text-right">
                                        <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-1">Item Total</p>
                                        <p className="text-xl font-black text-slate-900">${item.product.pricePerDay * item.days}</p>
                                    </div>
                                    <button
                                        onClick={() => removeFromCart(item.product._id)}
                                        className="p-3 bg-red-50 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all"
                                    >
                                        <Trash2 size={20} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-xl shadow-slate-200/50 sticky top-24">
                            <h2 className="text-2xl font-bold text-slate-900 mb-8 pb-6 border-b border-slate-50">Order Summary</h2>

                            <div className="space-y-4 mb-8">
                                <div className="flex justify-between text-slate-500 font-medium">
                                    <span>Subtotal</span>
                                    <span>${subtotal}</span>
                                </div>
                                <div className="flex justify-between text-slate-500 font-medium">
                                    <span>Service Fee</span>
                                    <span>$0</span>
                                </div>
                                <div className="pt-4 border-t border-slate-50 flex justify-between items-end">
                                    <span className="text-slate-900 font-bold">Total Amount</span>
                                    <span className="text-3xl font-black text-indigo-600">${subtotal}</span>
                                </div>
                            </div>

                            {error && (
                                <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-2xl flex items-center gap-2 text-xs font-bold uppercase">
                                    <Info size={16} /> {error}
                                </div>
                            )}

                            <button
                                onClick={handleCheckout}
                                disabled={loading}
                                className="w-full btn-primary py-5 rounded-2xl text-lg font-black shadow-xl shadow-indigo-500/20 disabled:opacity-50 transition-all flex items-center justify-center gap-3"
                            >
                                {loading ? 'Processing...' : 'Secure Checkout'}
                                {!loading && <ArrowRight size={22} />}
                            </button>

                            <p className="mt-6 text-center text-xs text-slate-400 font-medium">
                                By clicking "Secure Checkout", you agree to our <span className="text-indigo-400 underline">Rental Terms</span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
