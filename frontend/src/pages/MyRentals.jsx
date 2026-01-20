import React, { useState, useEffect } from 'react';
import { Calendar, Package, Clock, CheckCircle2, XCircle } from 'lucide-react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const MyRentals = () => {
    const [rentals, setRentals] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();

    useEffect(() => {
        const fetchRentals = async () => {
            try {
                const { data } = await api.get('/rentals/myrentals');
                setRentals(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        if (user) fetchRentals();
    }, [user]);

    const getStatusStyle = (status) => {
        switch (status) {
            case 'active': return 'bg-blue-50 text-blue-600 border-blue-100';
            case 'completed': return 'bg-green-50 text-green-600 border-green-100';
            case 'cancelled': return 'bg-red-50 text-red-600 border-red-100';
            default: return 'bg-amber-50 text-amber-600 border-amber-100';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'active': return <Clock size={16} />;
            case 'completed': return <CheckCircle2 size={16} />;
            case 'cancelled': return <XCircle size={16} />;
            default: return <Clock size={16} />;
        }
    };

    if (loading) return (
        <div className="container mx-auto px-4 py-20 flex justify-center">
            <div className="animate-spin w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full" />
        </div>
    );

    return (
        <div className="bg-slate-50 min-h-screen pb-20">
            <div className="container mx-auto px-4 pt-12">
                <h1 className="text-4xl font-extrabold text-slate-900 mb-2">My Rentals</h1>
                <p className="text-slate-500 mb-12">Track your current and past rental orders</p>

                {rentals.length === 0 ? (
                    <div className="bg-white rounded-[40px] p-20 text-center border border-slate-100">
                        <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
                            <Package size={40} />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">No rentals yet</h3>
                        <p className="text-slate-500 mb-8">You haven't rented any items yet. Start exploring our catalog.</p>
                        <Link to="/products" className="btn-primary rounded-full inline-flex">
                            Browse Products
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {rentals.map((rental) => (
                            <div key={rental._id} className="bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-sm flex flex-col md:flex-row gap-8 items-center">
                                <div className="w-40 h-40 rounded-2xl overflow-hidden bg-slate-100 flex-shrink-0">
                                    <img src={rental.product.images[0]} className="w-full h-full object-cover" alt={rental.product.name} />
                                </div>

                                <div className="flex-grow text-center md:text-left">
                                    <div className="flex flex-wrap justify-center md:justify-start gap-3 mb-3">
                                        <span className={`px-4 py-1.5 rounded-full border text-xs font-bold uppercase tracking-wider flex items-center gap-2 ${getStatusStyle(rental.status)}`}>
                                            {getStatusIcon(rental.status)} {rental.status}
                                        </span>
                                        <span className="px-4 py-1.5 bg-slate-100 text-slate-600 rounded-full text-xs font-bold uppercase tracking-wider">
                                            Order ID: {rental._id.slice(-8)}
                                        </span>
                                    </div>

                                    <h3 className="text-2xl font-bold text-slate-900 mb-2">{rental.product.name}</h3>

                                    <div className="flex flex-wrap justify-center md:justify-start gap-6 text-slate-500 font-medium">
                                        <div className="flex items-center gap-2">
                                            <Calendar size={18} className="text-indigo-500" />
                                            <span>{new Date(rental.startDate).toLocaleDateString()} - {new Date(rental.endDate).toLocaleDateString()}</span>
                                        </div>
                                        <div className="flex items-center gap-2 font-bold text-slate-800">
                                            Total: ${rental.totalCost}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-3 min-w-[150px]">
                                    <Link
                                        to={`/product/${rental.product._id}`}
                                        className="btn-secondary rounded-xl py-2.5 text-sm"
                                    >
                                        View Product
                                    </Link>
                                    <button className="text-indigo-600 text-sm font-bold hover:underline">
                                        Download Invoice
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyRentals;
