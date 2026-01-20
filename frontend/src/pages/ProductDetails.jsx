import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Calendar, Shield, Package, ArrowLeft, Info, ShoppingCart } from 'lucide-react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const ProductDetails = () => {
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [renting, setRenting] = useState(false);
    const [error, setError] = useState('');

    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const { addToCart } = useCart();

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const { data } = await api.get(`/products/${id}`);
                setProduct(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    const calculateDays = () => {
        if (!startDate || !endDate) return 0;
        const start = new Date(startDate);
        const end = new Date(endDate);
        const diff = end - start;
        const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
        return days > 0 ? days : 0;
    };

    const totalCost = calculateDays() * (product?.pricePerDay || 0);

    const handleAddToCart = () => {
        if (!startDate || !endDate || calculateDays() <= 0) {
            setError('Please select valid rental dates');
            return;
        }
        addToCart(product, calculateDays(), startDate, endDate);
        navigate('/cart');
    };

    const handleRent = async () => {
        if (!user) {
            navigate('/login');
            return;
        }

        if (!startDate || !endDate || calculateDays() <= 0) {
            setError('Please select valid rental dates');
            return;
        }

        setRenting(true);
        setError('');
        try {
            await api.post('/rentals', {
                productId: product._id,
                startDate,
                endDate,
                totalCost
            });
            navigate('/my-rentals');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to place rental order');
        } finally {
            setRenting(false);
        }
    };

    if (loading) return (
        <div className="container mx-auto px-4 py-20 flex justify-center">
            <div className="animate-spin w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full" />
        </div>
    );

    if (!product) return <div>Product not found</div>;

    return (
        <div className="bg-slate-50 min-h-screen pb-20">
            <div className="container mx-auto px-4 pt-10">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-medium mb-8 transition-colors"
                >
                    <ArrowLeft size={20} /> Back to Catalog
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white p-6 md:p-12 rounded-[40px] shadow-sm border border-slate-100">
                    {/* Images */}
                    <div className="space-y-6">
                        <div className="aspect-square rounded-[32px] overflow-hidden border border-slate-50 shadow-inner bg-slate-100">
                            <img
                                src={product.images[0]}
                                alt={product.name}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="grid grid-cols-4 gap-4">
                            {product.images.map((img, i) => (
                                <div key={i} className="aspect-square rounded-2xl overflow-hidden border-2 border-indigo-100 p-1 opacity-50 hover:opacity-100 transition-opacity cursor-pointer">
                                    <img src={img} className="w-full h-full object-cover rounded-xl" />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Details */}
                    <div className="flex flex-col">
                        <div className="mb-8">
                            <span className="px-4 py-1.5 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold uppercase tracking-wider mb-4 inline-block">
                                {product.category}
                            </span>
                            <h1 className="text-4xl font-extrabold text-slate-900 mb-4">{product.name}</h1>
                            <div className="flex items-center gap-4 text-slate-500 text-sm">
                                <div className="flex items-center gap-1">
                                    <Package size={16} /> <span>In Stock</span>
                                </div>
                                <div className="w-1 h-1 rounded-full bg-slate-300" />
                                <div className="flex items-center gap-1">
                                    <Shield size={16} /> <span>Insured</span>
                                </div>
                            </div>
                        </div>

                        <p className="text-slate-600 leading-relaxed mb-10 pb-10 border-b border-slate-50">
                            {product.description}
                        </p>

                        <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
                            <div className="flex justify-between items-end mb-8">
                                <div>
                                    <p className="text-sm text-slate-500 mb-1 font-medium uppercase tracking-wide">Daily Rate</p>
                                    <p className="text-3xl font-extrabold text-slate-900">${product.pricePerDay}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm text-slate-500 mb-1 font-medium">Availability</p>
                                    <span className={`text-sm font-bold ${product.availability ? 'text-green-600' : 'text-red-500'}`}>
                                        {product.availability ? 'Instantly Available' : 'Currently Rented'}
                                    </span>
                                </div>
                            </div>

                            <div className="space-y-4 mb-8">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Start Date</label>
                                        <input
                                            type="date"
                                            className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all"
                                            value={startDate}
                                            onChange={(e) => setStartDate(e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">End Date</label>
                                        <input
                                            type="date"
                                            className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all"
                                            value={endDate}
                                            onChange={(e) => setEndDate(e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>

                            {totalCost > 0 && (
                                <div className="mb-8 p-4 bg-indigo-600 rounded-2xl text-white flex justify-between items-center group overflow-hidden relative shadow-lg">
                                    <div className="relative z-10">
                                        <p className="text-indigo-200 text-xs font-bold uppercase tracking-widest mb-1">Estimated Total</p>
                                        <p className="text-2xl font-black">${totalCost}</p>
                                    </div>
                                    <div className="text-right relative z-10">
                                        <p className="text-xs font-bold bg-white/20 px-3 py-1 rounded-full">{calculateDays()} Days</p>
                                    </div>
                                </div>
                            )}

                            {error && (
                                <div className="mb-4 p-4 bg-red-50 text-red-600 rounded-xl flex items-center gap-2 text-xs font-bold uppercase">
                                    <Info size={16} /> {error}
                                </div>
                            )}

                            <div className="flex gap-4">
                                <button
                                    onClick={handleAddToCart}
                                    disabled={!product.availability}
                                    className="flex-1 btn-secondary py-4 rounded-2xl text-lg font-bold disabled:opacity-50"
                                >
                                    <ShoppingCart size={20} /> Add to Cart
                                </button>
                                <button
                                    onClick={handleRent}
                                    disabled={renting || !product.availability}
                                    className="flex-1 btn-primary py-4 rounded-2xl text-lg font-black shadow-xl shadow-indigo-500/20 disabled:opacity-50 transition-all font-bold"
                                >
                                    {renting ? 'Processing...' : 'Rent Now'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
