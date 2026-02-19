
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartItem } from '../types';

interface CartProps {
  items: CartItem[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
}

export const Cart: React.FC<CartProps> = ({ items, onUpdateQty, onRemove }) => {
  const navigate = useNavigate();
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = items.length > 0 ? 45 : 0;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <div className="w-24 h-24 bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-8 text-slate-700">
          <i className="fas fa-shopping-basket text-4xl"></i>
        </div>
        <h2 className="text-3xl font-bold mb-4">Your celestial basket is empty</h2>
        <p className="text-slate-400 mb-8 max-w-sm mx-auto">Looks like you haven't added any gear to your mission yet. Let's find some stars!</p>
        <Link to="/shop" className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-bold transition-all">
          Explore Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
      <h1 className="text-3xl font-bold mb-10 font-orbitron">Your Cargo</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          {items.map(item => (
            <div key={item.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex gap-6 items-center">
              <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <Link to={`/product/${item.id}`} className="text-lg font-bold text-white hover:text-indigo-400 transition-colors truncate block">
                  {item.name}
                </Link>
                <p className="text-sm text-slate-500 mb-2">{item.category}</p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center bg-slate-950 border border-slate-800 rounded-lg">
                    <button
                      onClick={() => onUpdateQty(item.id, -1)}
                      className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                    >
                      <i className="fas fa-minus text-xs"></i>
                    </button>
                    <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                    <button
                      onClick={() => onUpdateQty(item.id, 1)}
                      className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                    >
                      <i className="fas fa-plus text-xs"></i>
                    </button>
                  </div>
                  <button
                    onClick={() => onRemove(item.id)}
                    className="text-xs text-rose-400 hover:text-rose-300 font-semibold"
                  >
                    Remove
                  </button>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-white">${(item.price * item.quantity).toLocaleString()}</p>
                <p className="text-xs text-slate-500">${item.price.toLocaleString()} each</p>
              </div>
            </div>
          ))}
        </div>

        <aside className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <h3 className="text-xl font-bold mb-6">Order Summary</h3>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-slate-400">
                <span>Subtotal</span>
                <span className="text-white">${subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Secure Shipping</span>
                <span className="text-white">${shipping.toLocaleString()}</span>
              </div>
              <div className="pt-4 border-t border-slate-800 flex justify-between">
                <span className="text-lg font-bold">Total</span>
                <span className="text-2xl font-bold text-indigo-400">${total.toLocaleString()}</span>
              </div>
            </div>
            <button
              onClick={() => navigate('/checkout')}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2"
            >
              Secure Checkout
              <i className="fas fa-lock text-sm"></i>
            </button>
          </div>

          <div className="bg-indigo-600/10 border border-indigo-500/20 rounded-2xl p-6">
            <div className="flex items-center gap-4 mb-4">
              <i className="fas fa-info-circle text-indigo-400 text-xl"></i>
              <h4 className="font-bold">Pro Tip</h4>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Join our Stellar Club for an extra 5% off this order and early access to astronomical events.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
};
