import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingBag, Users as UsersIcon, Plus, ChevronRight, BarChart3, Settings } from 'lucide-react';
import api from '../utils/api';

const AdminProducts = () => {
    const [products, setProducts] = useState([]);
    useEffect(() => {
        api.get('/products').then(res => setProducts(res.data.products));
    }, []);

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-slate-800">Manage Products</h2>
                <button className="btn-primary py-2 px-4 rounded-xl text-sm">
                    <Plus size={18} /> Add Product
                </button>
            </div>
            <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 text-slate-400 text-xs font-bold uppercase tracking-wider">
                        <tr>
                            <th className="px-6 py-4">Product</th>
                            <th className="px-6 py-4">Category</th>
                            <th className="px-6 py-4">Price/Day</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {products.map(p => (
                            <tr key={p._id} className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <img src={p.images[0]} className="w-10 h-10 rounded-lg object-cover" />
                                        <span className="font-bold text-slate-700">{p.name}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-slate-500 font-medium">{p.category}</td>
                                <td className="px-6 py-4 font-bold text-slate-700">${p.pricePerDay}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${p.availability ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                                        {p.availability ? 'In Stock' : 'Rented'}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-indigo-600 font-bold text-sm hover:underline">Edit</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const AdminRentals = () => {
    const [rentals, setRentals] = useState([]);
    useEffect(() => {
        api.get('/rentals').then(res => setRentals(res.data));
    }, []);

    return (
        <div className="space-y-8">
            <h2 className="text-2xl font-bold text-slate-800">Rental Orders</h2>
            <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 text-slate-400 text-xs font-bold uppercase tracking-wider">
                        <tr>
                            <th className="px-6 py-4">Order ID</th>
                            <th className="px-6 py-4">User</th>
                            <th className="px-6 py-4">Product</th>
                            <th className="px-6 py-4">Cost</th>
                            <th className="px-6 py-4">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {rentals.map(r => (
                            <tr key={r._id} className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4 text-slate-500 font-mono text-xs">{r._id.slice(-8)}</td>
                                <td className="px-6 py-4 text-slate-700 font-medium">{r.user?.name}</td>
                                <td className="px-6 py-4 text-slate-700 font-medium">{r.product?.name}</td>
                                <td className="px-6 py-4 font-bold text-indigo-600">${r.totalCost}</td>
                                <td className="px-6 py-4">
                                    <span className="px-3 py-1 bg-amber-50 text-amber-600 rounded-full text-[10px] font-bold uppercase">
                                        {r.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const AdminDashboard = () => {
    const location = useLocation();

    const menuItems = [
        { icon: <BarChart3 size={20} />, label: 'Overview', path: '/admin' },
        { icon: <Package size={20} />, label: 'Products', path: '/admin/products' },
        { icon: <ShoppingBag size={20} />, label: 'Rentals', path: '/admin/rentals' },
        { icon: <UsersIcon size={20} />, label: 'Users', path: '/admin/users' },
    ];

    return (
        <div className="container mx-auto px-4 py-12 flex flex-col md:flex-row gap-12">
            {/* Sidebar */}
            <aside className="w-full md:w-64 space-y-2">
                {menuItems.map(item => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`flex items-center gap-4 px-6 py-4 rounded-2xl font-bold transition-all ${location.pathname === item.path
                                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30'
                                : 'text-slate-500 hover:bg-slate-100'
                            }`}
                    >
                        {item.icon}
                        {item.label}
                    </Link>
                ))}
            </aside>

            {/* Main Content */}
            <main className="flex-grow">
                <Routes>
                    <Route path="/" element={
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
                                <p className="text-slate-500 font-bold uppercase text-xs tracking-widest mb-2">Total Revenue</p>
                                <p className="text-4xl font-black text-slate-900">$24,500</p>
                            </div>
                            <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
                                <p className="text-slate-500 font-bold uppercase text-xs tracking-widest mb-2">Active Rentals</p>
                                <p className="text-4xl font-black text-slate-900">18</p>
                            </div>
                            <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
                                <p className="text-slate-500 font-bold uppercase text-xs tracking-widest mb-2">New Members</p>
                                <p className="text-4xl font-black text-slate-900">142</p>
                            </div>
                        </div>
                    } />
                    <Route path="/products" element={<AdminProducts />} />
                    <Route path="/rentals" element={<AdminRentals />} />
                    <Route path="/users" element={
                        <div className="p-20 text-center bg-white rounded-[40px]">
                            <UsersIcon size={48} className="mx-auto text-slate-200 mb-6" />
                            <h2 className="text-2xl font-bold text-slate-800">User Management Coming Soon</h2>
                        </div>
                    } />
                </Routes>
            </main>
        </div>
    );
};

export default AdminDashboard;
