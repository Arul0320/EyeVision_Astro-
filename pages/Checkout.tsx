
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartItem } from '../types';
import { CONTACT_WHATSAPP } from '../constants';
import { api } from '../services/api';

interface CheckoutProps {
  items: CartItem[];
  onClearCart: () => void;
}

export const Checkout: React.FC<CheckoutProps> = ({ items, onClearCart }) => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    phone: '',
    paymentMethod: 'Credit Card'
  });

  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const total = subtotal + 45;
  const orderId = `EV-${Math.floor(Math.random() * 90000) + 10000}`;

  const handleFinish = async () => {
    setStep(4);

    try {
      await api.createOrder({
        orderId: orderId,
        fullName: formData.fullName,
        email: formData.email,
        address: formData.address,
        city: formData.city,
        phone: formData.phone,
        totalPrice: total,
        items: items.map(i => ({
          name: i.name,
          price: i.price,
          quantity: i.quantity
        }))
      });
    } catch (e) {
      console.error("Order logging error:", e);
    }

    setTimeout(() => {
      setStep(5);
      onClearCart();
    }, 2500);
  };


  const shareToWhatsApp = () => {
    const productsText = items.map(i => `• ${i.name} (x${i.quantity})`).join('\n');
    const text = encodeURIComponent(
      `🌌 *EYEVISION OPTICS ORDER: ${orderId}*\n\n` +
      `*Products:*\n${productsText}\n\n` +
      `*Total:* $${total.toLocaleString()}\n` +
      `*Customer:* ${formData.fullName}\n` +
      `*Address:* ${formData.address}, ${formData.city}\n\n` +
      `_Please confirm my EyeVision order payment details!_`
    );
    window.open(`https://wa.me/${CONTACT_WHATSAPP}?text=${text}`, '_blank');
  };

  if (step === 4) return (
    <div className="max-w-2xl mx-auto py-40 text-center">
      <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-8"></div>
      <h2 className="font-orbitron text-2xl font-bold mb-2">Syncing with EyeVision Center...</h2>
      <p className="text-slate-500">Establishing secure logistics uplink</p>
    </div>
  );

  if (step === 5) return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center">

      <p className="text-slate-300 text-lg mb-8">
        Payment gateway is currently under processing.
        Order <strong>{orderId}</strong> has been recorded.
        Please finalize your order details via WhatsApp.
      </p>

      <button
        onClick={shareToWhatsApp}
        className="w-full bg-[#25D366] text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-3 text-lg shadow-lg shadow-emerald-600/10"
      >
        <i className="fab fa-whatsapp text-2xl"></i>
        Continue on WhatsApp
      </button>

      <button
        onClick={() => navigate('/')}
        className="mt-6 text-slate-500 hover:text-white transition-colors"
      >
        Return to EyeVision Home
      </button>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">
        {step === 1 && (
          <form onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
            <h2 className="text-2xl font-bold text-white font-orbitron mb-8">Shipping Node</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase">Full Name</label>
                <input required className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:border-indigo-500 outline-none"
                  value={formData.fullName} onChange={e => setFormData({ ...formData, fullName: e.target.value })} />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase">Email Address</label>
                <input required type="email" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:border-indigo-500 outline-none"
                  value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-xs font-bold text-slate-500 uppercase">Shipping Address</label>
                <input required className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:border-indigo-500 outline-none"
                  value={formData.address} onChange={e => setFormData({ ...formData, address: e.target.value })} />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase">City</label>
                <input required className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:border-indigo-500 outline-none"
                  value={formData.city} onChange={e => setFormData({ ...formData, city: e.target.value })} />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase">Phone</label>
                <input required className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:border-indigo-500 outline-none"
                  value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} />
              </div>
            </div>
            <button type="submit" className="mt-10 w-full bg-indigo-600 hover:bg-indigo-700 py-4 rounded-xl font-bold text-white transition-all">Proceed to Payment</button>
          </form>
        )}
        {/* {step === 3 && (
           <div>
              <h2 className="text-2xl font-bold text-white font-orbitron mb-8">Payment Protocol</h2>
              <div className="space-y-4 mb-10">
                {['Credit Card', 'Digital Wallet', 'Bank Transfer'].map(m => (
                  <button key={m} onClick={() => setFormData({...formData, paymentMethod: m})} className={`w-full p-5 border rounded-2xl text-left transition-all ${formData.paymentMethod === m ? 'border-indigo-500 bg-indigo-600/10' : 'border-slate-800 hover:bg-slate-800'}`}>
                    <span className="font-bold text-white">{m}</span>
                  </button>
                ))}
              </div>
              <div className="flex gap-4">
                <button onClick={() => setStep(1)} className="flex-1 border border-slate-700 py-4 rounded-xl font-bold">Back</button>
                <button onClick={() => setStep(3)} className="flex-1 bg-indigo-600 py-4 rounded-xl font-bold">Review Order</button>
              </div>
           </div>
         )} */}
        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white font-orbitron">Final Trajectory</h2>
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-2">
              <p className="text-white font-bold text-lg">{formData.fullName}</p>
              <p className="text-slate-400">{formData.address}, {formData.city}</p>
              <p className="text-slate-500 text-sm">{formData.paymentMethod}</p>
              <div className="mt-4 pt-4 border-t border-slate-800 flex justify-between font-bold">
                <span className="text-slate-300">Total Credits</span>
                <span className="text-indigo-400 text-2xl">${total.toLocaleString()}</span>
              </div>
            </div>
            <div className="flex gap-4">
              <button onClick={() => setStep(1)} className="flex-1 border border-slate-700 py-4 rounded-xl font-bold">Back</button>
              <button onClick={handleFinish} className="flex-1 bg-indigo-600 py-4 rounded-xl font-bold">Confirm & Sync</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};