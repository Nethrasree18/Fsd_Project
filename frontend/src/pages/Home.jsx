import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Monitor, Sofa, ArrowRight } from 'lucide-react';
import api from '../utils/api';
import ProductCard from '../components/ProductCard';

const Home = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const { data } = await api.get('/products');
                setProducts(data.products.slice(0, 4));
                setLoading(false);
            } catch (error) {
                console.error(error);
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    return (
        <div className="space-y-20 pb-20">
            {/* Hero Section */}
            <section className="relative h-[600px] flex items-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-900 via-indigo-800 to-transparent z-10 opacity-90" />
                <img
                    src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1920&q=80"
                    className="absolute inset-0 w-full h-full object-cover"
                    alt="Hero"
                />
                <div className="container mx-auto px-4 relative z-20">
                    <div className="max-w-2xl">
                        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-[1.1]">
                            Elevate Your Space with <span className="text-indigo-400">Flexibility</span>
                        </h1>
                        <p className="text-lg text-indigo-100 mb-10 leading-relaxed max-w-lg">
                            Rent premium furniture and high-end electronics for a fraction of the cost. Short-term or long-term, we've got you covered.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link to="/products" className="btn-primary py-4 px-8 rounded-2xl text-lg shadow-lg shadow-indigo-500/30">
                                Explore Catalog <ArrowRight size={20} />
                            </Link>
                            <div className="flex items-center gap-3 px-6 py-4 bg-white/10 backdrop-blur rounded-2xl text-white">
                                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                                <span className="font-medium text-sm">2,400+ items available</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Categories */}
            <section className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row gap-6">
                    <Link to="/products?category=Furniture" className="flex-1 group">
                        <div className="relative h-64 rounded-3xl overflow-hidden shadow-xl border border-slate-100">
                            <img
                                src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=70"
                                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                alt="Furniture"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
                            <div className="absolute bottom-6 left-8 flex items-center gap-4 text-white">
                                <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center">
                                    <Sofa size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold">Designer Furniture</h3>
                                    <p className="text-slate-300 text-sm italic">Starting at $10/day</p>
                                </div>
                            </div>
                        </div>
                    </Link>
                    <Link to="/products?category=Electronics" className="flex-1 group">
                        <div className="relative h-64 rounded-3xl overflow-hidden shadow-xl border border-slate-100">
                            <img
                                src="https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=70"
                                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                alt="Electronics"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
                            <div className="absolute bottom-6 left-8 flex items-center gap-4 text-white">
                                <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center">
                                    <Monitor size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold">Pro Electronics</h3>
                                    <p className="text-slate-300 text-sm italic">Rent the latest tech</p>
                                </div>
                            </div>
                        </div>
                    </Link>
                </div>
            </section>

            {/* Featured Products */}
            <section className="container mx-auto px-4">
                <div className="flex justify-between items-end mb-10">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-900 mb-2">Popular Rentals</h2>
                        <p className="text-slate-500">Discover what's trending in our community</p>
                    </div>
                    <Link to="/products" className="text-indigo-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
                        View All <ArrowRight size={18} />
                    </Link>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="animate-pulse bg-slate-100 rounded-3xl h-80" />
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {products.map((product) => (
                            <ProductCard key={product._id} product={product} />
                        ))}
                    </div>
                )}
            </section>

            {/* Why Us Section */}
            <section className="bg-slate-900 py-20">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold text-white mb-16">The RentFlow Experience</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {[
                            { title: 'Flexible Terms', desc: 'Rent for a day, a week, or a year. Change your mind anytime.' },
                            { title: 'Free Setup', desc: 'We deliver and install everything. You just sit back and relax.' },
                            { title: 'Damage Protection', desc: 'Accidents happen. Our coverage ensures you stay worry-free.' }
                        ].map((item, idx) => (
                            <div key={idx} className="p-8 rounded-3xl bg-white/5 border border-white/10 text-white">
                                <div className="w-12 h-12 bg-indigo-500/20 rounded-2xl flex items-center justify-center text-indigo-400 mx-auto mb-6">
                                    {idx + 1}
                                </div>
                                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                                <p className="text-slate-400">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
