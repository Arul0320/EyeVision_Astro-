
import React, { useState, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { Product, Category, skill_level } from '../types';

interface ShopProps {
  products: Product[];
  onAddToCart: (p: Product) => void;
}

export const Shop: React.FC<ShopProps> = ({ products, onAddToCart }) => {
  const { search } = useLocation();
  const params = new URLSearchParams(search);
  const initialCat = params.get('category') as Category | null;
  const initialQuery = params.get('search') || '';

  const [category, setCategory] = useState<Category | 'All'>(initialCat || 'All');
  const [skillLevel, setSkillLevel] = useState<skill_level | 'All'>('All');

  const [searchQuery, setSearchQuery] = useState(initialQuery);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const inStock = p.stock > 0;

      const matchCat = category === 'All' || p.category === category;
      const matchSkill = skillLevel === 'All' || p.skillLevel === skillLevel;

      const matchSearch =
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase());

      return inStock && matchCat && matchSkill && matchSearch;
    });
  }, [products, category, skillLevel, searchQuery]);



  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 flex flex-col lg:flex-row gap-12">
      {/* Sidebar Filters */}
      <aside className="w-full lg:w-64 space-y-8 flex-shrink-0">
        <div>
          <h3 className="font-bold text-white mb-4 uppercase tracking-wider text-sm">Search</h3>
          <input
            type="text"
            placeholder="Filter by name..."
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-sm focus:border-indigo-500 focus:outline-none"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div>
          <h3 className="font-bold text-white mb-4 uppercase tracking-wider text-sm">Category</h3>
          <div className="space-y-2">
            {['All', 'Telescopes', 'Binoculars', 'Mounts', 'Accessories', 'Astrophotography'].map((cat) => (
              <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="radio"
                  name="category"
                  checked={category === cat}
                  onChange={() => setCategory(cat as Category)}
                  className="hidden"
                />
                <span className={`w-4 h-4 rounded-full border border-slate-700 flex items-center justify-center transition-colors ${category === cat ? 'bg-indigo-600 border-indigo-600' : 'group-hover:border-slate-500'}`}>
                  {category === cat && <div className="w-1.5 h-1.5 bg-white rounded-full"></div>}
                </span>
                <span className={`text-sm transition-colors ${category === cat ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'}`}>{cat}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-bold text-white mb-4 uppercase tracking-wider text-sm">Skill Level</h3>
          <div className="space-y-2">
            {['All', 'Beginner', 'Intermediate', 'Professional'].map((level) => (
              <label key={level} className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="radio"
                  name="skill"
                  checked={skillLevel === level}
                  onChange={() => setSkillLevel(level as skill_level)}
                  className="hidden"
                />
                <span className={`w-4 h-4 rounded-full border border-slate-700 flex items-center justify-center transition-colors ${skillLevel === level ? 'bg-indigo-600 border-indigo-600' : 'group-hover:border-slate-500'}`}>
                  {skillLevel === level && <div className="w-1.5 h-1.5 bg-white rounded-full"></div>}
                </span>
                <span className={`text-sm transition-colors ${skillLevel === level ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'}`}>{level}</span>
              </label>
            ))}
          </div>
        </div>

        {/* <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-white uppercase tracking-wider text-sm">Max Price</h3>
            <span className="text-indigo-400 font-bold">${priceRange}</span>
          </div>
          <input
            type="range"
            min="0"
            max="10000"
            step="100"
            value={priceRange}
            onChange={(e) => setPriceRange(Number(e.target.value))}
            className="w-full accent-indigo-600 bg-slate-800 h-1.5 rounded-lg cursor-pointer"
          />
        </div> */}
      </aside>

      {/* Main Grid */}
      <main className="flex-1">
        <div className="flex justify-between items-center mb-8">
          <p className="text-slate-400">Found <span className="text-white font-bold">{filteredProducts.length}</span> astronomical items</p>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <div className="w-20 h-20 bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-700">
              <i className="fas fa-search text-3xl"></i>
            </div>
            <h3 className="text-xl font-bold mb-2">No gear found</h3>
            <p className="text-slate-500 max-w-sm mx-auto">Try adjusting filters or check back later!</p>
          </div>
        )}
      </main>
    </div>
  );
};
