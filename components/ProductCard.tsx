
import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden group transition-all hover:border-indigo-500/50 hover:shadow-2xl hover:shadow-indigo-500/10">
      <Link to={`/product/${product.id}`} className="block relative aspect-square overflow-hidden">
        <img 
          src={product.images[0]} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {product.isBestSeller && (
          <span className="absolute top-4 left-4 bg-amber-500 text-slate-950 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
            Best Seller
          </span>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
          <button 
            onClick={(e) => { e.preventDefault(); onAddToCart(product); }}
            className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform"
          >
            Add to Cart
          </button>
        </div>
      </Link>
      <div className="p-4">
        <div className="flex justify-between items-start mb-1">
          <span className="text-[10px] text-indigo-400 font-semibold uppercase tracking-widest">{product.category}</span>
          <div className="flex items-center gap-1 text-xs text-amber-400">
            <i className="fas fa-star"></i>
            <span>{product.rating}</span>
          </div>
        </div>
        <Link to={`/product/${product.id}`} className="block font-semibold text-white group-hover:text-indigo-400 transition-colors truncate">
          {product.name}
        </Link>
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-lg font-bold text-white">${product.price.toLocaleString()}</span>
          {product.oldPrice && (
            <span className="text-xs text-slate-500 line-through">${product.oldPrice.toLocaleString()}</span>
          )}
        </div>
      </div>
    </div>
  );
};
