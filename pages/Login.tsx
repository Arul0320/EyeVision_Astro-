
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User } from '../types';

interface LoginProps {
  onLogin: (u: User) => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Authorization logic: Only emails containing "admin" are granted admin privileges
    const isAdmin = email.toLowerCase().includes('admin');
    
    const mockUser: User = {
      id: '1',
      name: email.split('@')[0],
      email: email,
      role: isAdmin ? 'admin' : 'customer'
    };

    onLogin(mockUser);
    
    // Redirect customer to Home, and Admin to Dashboard
    if (isAdmin) {
      navigate('/admin');
    } else {
      navigate('/');
    }
  };

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center px-4 py-20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <i className="fas fa-user-astronaut text-[400px] absolute -bottom-20 -right-20"></i>
      </div>

      <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl relative z-10">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold font-orbitron mb-2">Platform Access</h2>
          <p className="text-slate-400">Authorized personnel only for Admin functions.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">Email Address</label>
            <input 
              required
              type="email" 
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 focus:border-indigo-500 focus:outline-none transition-colors"
              placeholder="admin@stellar.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">Password</label>
            <input 
              required
              type="password" 
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 focus:border-indigo-500 focus:outline-none transition-colors"
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>

          <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-xl font-bold transition-all shadow-lg shadow-indigo-600/20">
            Authenticate
          </button>
        </form>

        <div className="mt-10 p-4 bg-indigo-950/30 rounded-2xl border border-indigo-900/30 text-center">
          <p className="text-xs text-indigo-400/80 leading-relaxed">
            💡 Use an email containing "admin" to access the Management Panel.
          </p>
        </div>
      </div>
    </div>
  );
};
