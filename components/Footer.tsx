
import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 pt-16 pb-8 px-4 md:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        <div>
          <Link to="/" className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center">
              <i className="fas fa-eye text-white text-xs"></i>
            </div>
            <span className="font-orbitron text-xl font-bold tracking-tighter text-white uppercase">EYE<span className="text-indigo-500">VISION</span></span>
          </Link>
          <p className="text-slate-400 text-sm leading-relaxed">
            Your premier destination for high-precision optics, telescopes, and astrophotography tools. We redefine the way you see the universe.
          </p>
          <div className="flex gap-4 mt-6">
            <a href="#" className="w-10 h-10 bg-slate-900 flex items-center justify-center rounded-full hover:bg-indigo-600 transition-colors">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="#" className="w-10 h-10 bg-slate-900 flex items-center justify-center rounded-full hover:bg-indigo-600 transition-colors">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="#" className="w-10 h-10 bg-slate-900 flex items-center justify-center rounded-full hover:bg-indigo-600 transition-colors">
              <i className="fab fa-instagram"></i>
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-6 text-white">Quick Links</h4>
          <ul className="space-y-4 text-sm text-slate-400">
            <li><Link to="/shop" className="hover:text-white transition-colors">Shop All Products</Link></li>
            <li><Link to="/shop?category=Telescopes" className="hover:text-white transition-colors">Telescopes</Link></li>
            <li><Link to="/advisor" className="hover:text-white transition-colors">AI Vision Advisor</Link></li>
            <li><Link to="/track" className="hover:text-white transition-colors">Track Order</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-6 text-white">Support</h4>
          <ul className="space-y-4 text-sm text-slate-400">
            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Refund Policy</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-6 text-white">Newsletter</h4>
          <p className="text-slate-400 text-sm mb-4">Stay updated with the latest celestial events and gear releases.</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Your email" 
              className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-sm flex-1 focus:outline-none focus:border-indigo-500"
            />
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
              Join
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto border-t border-slate-800 pt-8 text-center text-slate-500 text-xs">
        &copy; {new Date().getFullYear()} EyeVision Optics. All rights reserved. Precision observation for the curious mind.
      </div>
    </footer>
  );
};