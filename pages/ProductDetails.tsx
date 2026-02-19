
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Product } from '../types';

interface ProductDetailsProps {
  products: Product[];
  onAddToCart: (p: Product) => void;
}

export const ProductDetails: React.FC<ProductDetailsProps> = ({ products, onAddToCart }) => {
  const { id } = useParams<{ id: string }>();
  const product = products.find(p => p.id === id);
  const [activeImg, setActiveImg] = useState(0);

  if (!product) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-4 text-white">Product Lost in Space</h2>
        <Link to="/shop" className="text-indigo-400 hover:underline">Return to Shop</Link>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
        {/* Gallery */}
        <div className="space-y-4">
          <div className="aspect-square bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 relative group">
            <img 
              src={product.images[activeImg] || 'https://via.placeholder.com/800'} 
              alt={product.name} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute top-4 right-4 bg-slate-950/60 backdrop-blur px-3 py-1.5 rounded-full flex items-center gap-1.5 text-amber-400">
              <i className="fas fa-star text-sm"></i>
              <span className="font-bold text-sm">{product.rating}</span>
              <span className="text-slate-400 text-xs font-normal">({product.reviewsCount} reviews)</span>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4">
            {product.images.map((img, idx) => (
              <button 
                key={idx} 
                onClick={() => setActiveImg(idx)}
                className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${activeImg === idx ? 'border-indigo-600' : 'border-slate-800 opacity-60 hover:opacity-100'}`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <div className="mb-6">
            <span className="inline-block px-3 py-1 bg-indigo-600/10 text-indigo-400 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
              {product.category} &bull; {product.skillLevel}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">{product.name}</h1>
            <p className="text-slate-400 leading-relaxed text-lg">{product.description}</p>
          </div>

          <div className="mb-8 p-6 bg-slate-900 rounded-2xl border border-slate-800">
            <div className="flex items-center gap-4 mb-2">
              <span className="text-3xl font-bold text-white">${product.price.toLocaleString()}</span>
              {product.oldPrice && (
                <span className="text-xl text-slate-500 line-through">${product.oldPrice.toLocaleString()}</span>
              )}
            </div>
            <p className={`text-sm ${product.stock > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              <i className="fas fa-box-open mr-2"></i>
              {product.stock > 0 ? `In Stock: ${product.stock} units available` : 'Out of Stock'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <button 
              onClick={() => onAddToCart(product)}
              disabled={product.stock === 0}
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-700 text-white px-8 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-3"
            >
              <i className="fas fa-shopping-cart"></i>
              Add to Cart
            </button>
          </div>
          
          <div className="border-t border-slate-800 pt-8 space-y-4">
            {Object.entries(product.specifications).map(([key, value]) => (
              <div key={key} className="flex justify-between py-2 border-b border-slate-900/50">
                <span className="text-slate-400 text-sm">{key}</span>
                <span className="text-white text-sm font-medium">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
