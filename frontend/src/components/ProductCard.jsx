import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight } from 'lucide-react';

const ProductCard = ({ product }) => {
    return (
        <div className="group bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-300">
            <div className="relative aspect-[4/3] overflow-hidden">
                <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 backdrop-blur shadow-sm rounded-full text-xs font-bold text-indigo-600 uppercase">
                    {product.category}
                </div>
                {!product.availability && (
                    <div className="absolute inset-0 bg-slate-900/60 flex items-center justify-center backdrop-blur-[2px]">
                        <span className="px-4 py-1.5 bg-red-500 text-white text-xs font-bold rounded-full uppercase tracking-wider">
                            Unavailable
                        </span>
                    </div>
                )}
            </div>

            <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-slate-900 line-clamp-1 group-hover:text-indigo-600 transition-colors">
                        {product.name}
                    </h3>
                </div>

                <p className="text-sm text-slate-500 line-clamp-2 mb-4 h-10">
                    {product.description}
                </p>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-50">
                    <div>
                        <span className="text-xl font-extrabold text-slate-900">${product.pricePerDay}</span>
                        <span className="text-xs text-slate-400 font-medium ml-1">/ day</span>
                    </div>
                    <Link
                        to={`/product/${product._id}`}
                        className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white transition-all duration-200"
                    >
                        <ArrowRight size={20} />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
