
import React from 'react';
import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { Product } from '../types';

interface HomeProps {
  products: Product[];
  onAddToCart: (p: Product) => void;
}

export const Home: React.FC<HomeProps> = ({ products, onAddToCart }) => {
  const featured = products.filter(p => p.isFeatured);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1464802686167-b939a6910659?auto=format&fit=crop&w=1920&q=80" 
            alt="Space Background" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-transparent to-slate-950"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl px-4 text-center">
          <div className="inline-block px-4 py-1.5 mb-6 bg-indigo-600/20 border border-indigo-500/30 rounded-full text-indigo-400 text-sm font-semibold tracking-wide animate-bounce">
            🔭 Vision Beyond Limits
          </div>
          <h1 className="font-orbitron text-5xl md:text-7xl font-bold mb-6 text-white leading-tight uppercase">
            EYE<span className="text-indigo-500">VISION</span> OPTICS
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            High-precision telescopes and celestial observation gear for the modern explorer. Experience the cosmos with unmatched clarity.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/shop" className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-lg shadow-indigo-600/20">
              Explore Collection
            </Link>
            <Link to="/advisor" className="w-full sm:w-auto bg-slate-800 hover:bg-slate-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all border border-slate-700">
              AI Vision Advisor
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      {featured.length > 0 && (
        <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="font-orbitron text-3xl font-bold text-white mb-2">Precision Gear</h2>
              <p className="text-slate-400">Hand-picked EyeVision selection for the elite astronomer.</p>
            </div>
            <Link to="/shop" className="text-indigo-400 hover:text-indigo-300 font-semibold flex items-center gap-2">
              View all products <i className="fas fa-arrow-right text-xs"></i>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featured.map(product => (
              <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
            ))}
          </div>
        </section>
      )}

      {/* Categories */}
      <section className="py-24 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="font-orbitron text-3xl font-bold text-white mb-12 text-center">Optics Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {[
              { name: 'Telescopes', img: 'telescope' },
              { name: 'Binoculars', img: 'binoculars' },
              { name: 'Mounts', img: 'mount' },
              { name: 'Astrophotography', img: 'camera' }
            ].map((cat) => (
              <Link 
                key={cat.name}
                to={`/shop?category=${cat.name}`}
                className="group relative h-48 rounded-2xl overflow-hidden"
              >
                <img 
                  src={`https://picsum.photos/seed/${cat.img}/600/400`} 
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-slate-950/60 group-hover:bg-slate-950/40 transition-colors flex items-center justify-center p-4">
                  <span className="font-orbitron text-xl font-bold text-white text-center">{cat.name}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Empty state hint */}
      {products.length === 0 && (
        <section className="py-24 text-center">
          <p className="text-slate-500 italic">No EyeVision products are currently in stock. Admins can sync the inventory in the portal.</p>
        </section>
      )}
    </div>
  );
};