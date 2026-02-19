
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

interface NavbarProps {
  cartCount: number;
  userRole: 'customer' | 'admin' | null;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cartCount, userRole, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <nav className="bg-slate-950/80 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50 px-4 md:px-8 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center group-hover:rotate-12 transition-transform">
            <i className="fas fa-eye text-white text-xl"></i>
          </div>
          <span className="font-orbitron text-2xl font-bold tracking-tighter text-white uppercase">EYE<span className="text-indigo-500">VISION</span></span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8 text-sm font-medium">
          <Link to="/" className="hover:text-indigo-400 transition-colors">Home</Link>
          <Link to="/shop" className="hover:text-indigo-400 transition-colors">Shop</Link>
          {/* <Link to="/advisor" className="hover:text-indigo-400 transition-colors text-indigo-400 flex items-center gap-1">
            <i className="fas fa-robot text-xs"></i> AI Advisor
          </Link> */}
        </div>

        <form onSubmit={handleSearch} className="hidden md:flex relative flex-1 max-w-md mx-8">
          <input
            type="text"
            placeholder="Search precision optics, telescopes..."
            className="w-full bg-slate-900 border border-slate-700 rounded-full py-2 px-4 pl-10 text-sm focus:outline-none focus:border-indigo-500"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"></i>
        </form>

        <div className="flex items-center gap-4">
          <Link to="/cart" className="relative p-2 hover:bg-slate-800 rounded-full transition-colors">
            <i className="fas fa-shopping-cart text-lg"></i>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full border-2 border-slate-950">
                {cartCount}
              </span>
            )}
          </Link>

          {userRole === 'admin' ? (
            <Link to="/admin" className="p-2 hover:bg-slate-800 rounded-full transition-colors" title="Admin Dashboard">
              <i className="fas fa-user-shield text-lg text-indigo-400"></i>
            </Link>
          ) : (
            <Link to="/login" className="bg-slate-900 border border-slate-700 hover:border-indigo-500 text-white px-5 py-2 rounded-full text-sm font-semibold transition-all">
              Admin Portal
            </Link>
          )}

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden p-2">
            <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'} text-lg`}></i>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-slate-900 border-b border-slate-800 p-6 flex flex-col gap-4 animate-in slide-in-from-top duration-300">
          <Link to="/" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium py-2 border-b border-slate-800">Home</Link>
          <Link to="/shop" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium py-2 border-b border-slate-800">Shop</Link>
          <Link to="/advisor" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium py-2 border-b border-slate-800 text-indigo-400">AI Advisor</Link>
          {userRole ? (
            <button onClick={() => { onLogout(); setIsMenuOpen(false); }} className="text-left text-red-400 font-medium py-2">Logout</button>
          ) : (
            <Link to="/login" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium py-2">Admin Portal</Link>
          )}
        </div>
      )}
    </nav>
  );
};