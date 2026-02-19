
import React, { useState, useRef, useEffect } from 'react';
import { Product, Category } from '../types';

interface AdminDashboardProps {
  products: Product[];
  orders: any[];
  onAddProduct: (p: Product) => Promise<void>;
  onDeleteProduct: (id: string) => Promise<void>;
  onUpdateProduct: (p: Product) => Promise<void>;
  onRefresh?: () => Promise<void>;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  products,
  orders,
  onAddProduct,
  onDeleteProduct,
  onUpdateProduct,
  onRefresh
}) => {
  const [activeTab, setActiveTab] = useState<'inventory' | 'missions'>('inventory');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [viewingOrder, setViewingOrder] = useState<any | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Auto-refresh data when the admin dashboard loads to ensure orders from localStorage are current
  useEffect(() => {
    if (onRefresh) {
      onRefresh();
    }
  }, []);

  const handleManualRefresh = async () => {
    if (!onRefresh) return;
    setIsRefreshing(true);
    await onRefresh();
    setTimeout(() => setIsRefreshing(false), 600);
  };

  const [formData, setFormData] = useState<Partial<Product>>({
    name: "",
    description: "",
    price: 0,
    category: "Telescopes",
    skillLevel: "Beginner",
    brand: "",
    stock: 0,
    rating: 4.5,
    reviewsCount: 0,
    images: [],
    specifications: {},
    isFeatured: false,
    isBestSeller: false
  });

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      price: 0,
      category: "Telescopes",
      skillLevel: "Beginner",
      brand: "",
      stock: 0,
      rating: 4.5,
      reviewsCount: 0,
      images: [],
      specifications: {},
      isFeatured: false,
      isBestSeller: false
    });
    setEditingProduct(null);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const newImages: string[] = [...(formData.images || [])];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const reader = new FileReader();
      const promise = new Promise<string>((resolve) => {
        reader.onloadend = () => resolve(reader.result as string);
      });
      reader.readAsDataURL(file);
      const base64 = await promise;
      newImages.push(base64);
    }
    setFormData({ ...formData, images: newImages });
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const removeImage = (index: number) => {
    const updated = [...(formData.images || [])];
    updated.splice(index, 1);
    setFormData({ ...formData, images: updated });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.description || !formData.description.trim()) {
      alert("Description is required");
      return;
    }

    setIsSaving(true);

    try {
      const payload: Product = {
        id: editingProduct?.id || Date.now().toString(),
        name: formData.name!,
        description: formData.description!,
        price: formData.price!,
        oldPrice: formData.oldPrice,
        category: formData.category!,
        skillLevel: formData.skillLevel!,
        brand: formData.brand!,
        stock: formData.stock!,
        rating: formData.rating ?? 4.5,
        reviewsCount: formData.reviewsCount ?? 0,
        images:
          formData.images && formData.images.length > 0
            ? formData.images
            : ["https://via.placeholder.com/400?text=No+Image"],
        specifications: formData.specifications || {},
        isBestSeller: formData.isBestSeller,
        isFeatured: formData.isFeatured
      };

      if (editingProduct) {
        await onUpdateProduct(payload);
      } else {
        await onAddProduct(payload);
      }

      resetForm();
      setShowAddModal(false);
    } catch (err) {
      console.error(err);
      alert("Failed to save product. Check console.");
    } finally {
      setIsSaving(false);
    }
  };


  const exportProductsCSV = () => {
    const headers = ['ID', 'Name', 'Category', 'Brand', 'Price', 'Stock', 'Rating', 'Featured', 'Best Seller', 'Description'];
    const rows = products.map(p => [
      p.id,
      `"${p.name.replace(/"/g, '""')}"`,
      p.category,
      p.brand,
      p.price,
      p.stock,
      p.rating,
      p.isFeatured ? 'Yes' : 'No',
      p.isBestSeller ? 'Yes' : 'No',
      `"${p.description.replace(/"/g, '""').substring(0, 50)}..."`
    ]);
    downloadCSV('eyevision-inventory-report.csv', headers, rows);
  };

  const exportOrdersCSV = () => {
    const headers = ['Order ID', 'Date', 'Buyer Name', 'Email', 'Phone', 'Address', 'City', 'Total Credits', 'Items Count'];
    const rows = orders.map(o => {
      const items = Array.isArray(o.items_json) ? o.items_json : [];
      return [
        o.order_id,
        o.created_at || 'N/A',
        `"${o.full_name.replace(/"/g, '""')}"`,
        o.email,
        o.phone,
        `"${o.address.replace(/"/g, '""')}"`,
        o.city,
        o.total_price,
        items.length
      ];
    });
    downloadCSV('eyevision-buyer-missions.csv', headers, rows);
  };

  const downloadCSV = (filename: string, headers: string[], rows: any[][]) => {
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-bold text-white font-orbitron uppercase tracking-tighter">Command Center</h1>
          <p className="text-slate-400 mt-1 flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${isRefreshing ? 'bg-amber-500 animate-ping' : 'bg-emerald-500 animate-pulse'}`}></span>
            {isRefreshing ? 'Scanning Database...' : 'System Online • Level 5 Authorization'}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <button
            onClick={handleManualRefresh}
            className="text-[10px] font-bold text-slate-500 hover:text-indigo-400 transition-colors flex items-center gap-2 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg"
          >
            <i className={`fas fa-sync ${isRefreshing ? 'animate-spin' : ''}`}></i>
            REFRESH LINK
          </button>

          <div className="flex items-center bg-slate-900/80 backdrop-blur-sm border border-slate-800 p-1.5 rounded-2xl shadow-inner">
            <button
              onClick={() => setActiveTab('inventory')}
              className={`px-8 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 flex items-center gap-2 ${activeTab === 'inventory' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 translate-y-[-1px]' : 'text-slate-500 hover:text-white hover:bg-slate-800'}`}
            >
              <i className="fas fa-boxes"></i> Equipment
            </button>
            <button
              onClick={() => setActiveTab('missions')}
              className={`px-8 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 flex items-center gap-2 ${activeTab === 'missions' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 translate-y-[-1px]' : 'text-slate-500 hover:text-white hover:bg-slate-800'}`}
            >
              <i className="fas fa-satellite-dish"></i> Missions
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Optics Inventory', val: products.length, icon: 'fa-microscope', color: 'indigo' },
          { label: 'Total Units', val: products.reduce((s, p) => s + (p.stock || 0), 0), icon: 'fa-box', color: 'indigo' },
          { label: 'Completed Missions', val: orders.length, icon: 'fa-flag-checkered', color: 'emerald' },
          { label: 'Gross Revenue', val: `$${orders.reduce((s, o) => s + Number(o.total_price || 0), 0).toLocaleString()}`, icon: 'fa-chart-line', color: 'emerald' }
        ].map((stat, i) => (
          <div key={i} className="bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-xl hover:border-slate-700 transition-all hover:translate-y-[-4px]">
            <div className={`w-10 h-10 rounded-xl ${stat.color === 'indigo' ? 'bg-indigo-500/10 text-indigo-500' : 'bg-emerald-500/10 text-emerald-500'} flex items-center justify-center mb-4`}>
              <i className={`fas ${stat.icon}`}></i>
            </div>
            <h3 className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em] mb-1">{stat.label}</h3>
            <p className="text-3xl font-bold text-white">{stat.val}</p>
          </div>
        ))}
      </div>

      {/* Main Content Area */}
      {activeTab === 'inventory' ? (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
          <div className="p-8 border-b border-slate-800 bg-slate-900/50 flex flex-wrap justify-between items-center gap-4">
            <div>
              <h3 className="text-xl font-bold text-white font-orbitron uppercase tracking-tight">Equipment Database</h3>
              <p className="text-xs text-slate-500 mt-1">Manage and update orbital observation gear</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={exportProductsCSV}
                className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-5 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2 border border-slate-700 hover:border-slate-500"
              >
                <i className="fas fa-file-csv"></i> Export CSV
              </button>
              <button
                onClick={() => { resetForm(); setShowAddModal(true); }}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2 shadow-lg shadow-indigo-600/20"
              >
                <i className="fas fa-plus"></i> Launch New Optics
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-950 text-left border-b border-slate-800">
                  <th className="px-8 py-5 text-xs font-bold text-slate-500 uppercase tracking-widest">Model & Gear</th>
                  <th className="px-8 py-5 text-xs font-bold text-slate-500 uppercase tracking-widest">Manufacturer</th>
                  <th className="px-8 py-5 text-xs font-bold text-slate-500 uppercase tracking-widest">Type</th>
                  <th className="px-8 py-5 text-xs font-bold text-slate-500 uppercase tracking-widest">Price</th>
                  <th className="px-8 py-5 text-xs font-bold text-slate-500 uppercase tracking-widest">Stock</th>
                  <th className="px-8 py-5 text-xs font-bold text-slate-500 uppercase tracking-widest text-right">Operations</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {products.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-8 py-20 text-center">
                      <div className="text-slate-600 mb-4 opacity-20">
                        <i className="fas fa-satellite text-6xl"></i>
                      </div>
                      <p className="text-slate-500 font-medium italic">Scanning... No hardware detected in database.</p>
                    </td>
                  </tr>
                ) : products.map(p => (
                  <tr key={p.id} className="hover:bg-slate-800/40 transition-colors group">
                    <td className="px-8 py-5 flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-950 border border-slate-800 group-hover:border-indigo-500/50 transition-colors">
                        <img src={p.images[0]} className="w-full h-full object-cover" alt="" />
                      </div>
                      <div>
                        <span className="font-bold text-slate-200 block group-hover:text-white transition-colors">{p.name}</span>
                        <div className="flex gap-2 mt-1">
                          {p.isFeatured && <span className="text-[8px] bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-1.5 py-0.5 rounded font-bold uppercase">Featured</span>}
                          {p.isBestSeller && <span className="text-[8px] bg-amber-500/10 text-amber-500 border border-amber-500/20 px-1.5 py-0.5 rounded font-bold uppercase">Best Seller</span>}
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-slate-400 text-sm font-medium">{p.brand}</td>
                    <td className="px-8 py-5">
                      <span className="text-xs bg-slate-800 text-slate-300 px-2 py-1 rounded-lg border border-slate-700">{p.category}</span>
                    </td>
                    <td className="px-8 py-5 font-mono text-sm text-slate-200">${p.price.toLocaleString()}</td>
                    <td className="px-8 py-5 text-sm">
                      <div className="flex flex-col gap-1">
                        <div className="flex justify-between w-24">
                          <span className="text-[10px] font-bold text-slate-500 uppercase">Load</span>
                          <span className={`text-[10px] font-bold ${p.stock < 5 ? 'text-rose-500' : 'text-emerald-500'}`}>{p.stock} Units</span>
                        </div>
                        <div className="w-24 h-1 bg-slate-800 rounded-full overflow-hidden">
                          <div
                            className={`h-full transition-all ${p.stock < 5 ? 'bg-rose-500' : 'bg-emerald-500'}`}
                            style={{ width: `${Math.min(100, (p.stock / 20) * 100)}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-right space-x-2">
                      <button onClick={() => { setEditingProduct(p); setFormData(p); setShowAddModal(true); }} className="w-9 h-9 text-indigo-400 hover:bg-indigo-400/10 border border-transparent hover:border-indigo-400/20 rounded-xl transition-all">
                        <i className="fas fa-edit"></i>
                      </button>
                      <button onClick={() => onDeleteProduct(p.id)} className="w-9 h-9 text-rose-400 hover:bg-rose-400/10 border border-transparent hover:border-rose-400/20 rounded-xl transition-all">
                        <i className="fas fa-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl animate-in slide-in-from-right duration-300">
          <div className="p-8 border-b border-slate-800 bg-slate-900/50 flex flex-wrap justify-between items-center gap-4">
            <div>
              <h3 className="text-xl font-bold text-white font-orbitron uppercase tracking-tight">Mission Logistics</h3>
              <p className="text-xs text-slate-500 mt-1">Audit and track customer mission history</p>
            </div>
            <button
              onClick={exportOrdersCSV}
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-5 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2 border border-slate-700 hover:border-slate-500"
            >
              <i className="fas fa-file-csv"></i> Export Buyers Data
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-950 text-left border-b border-slate-800">
                  <th className="px-8 py-5 text-xs font-bold text-slate-500 uppercase tracking-widest">ID & Timestamp</th>
                  <th className="px-8 py-5 text-xs font-bold text-slate-500 uppercase tracking-widest">Buyer Identity</th>
                  <th className="px-8 py-5 text-xs font-bold text-slate-500 uppercase tracking-widest">Contact Intel</th>
                  <th className="px-8 py-5 text-xs font-bold text-slate-500 uppercase tracking-widest">Operational Area</th>
                  <th className="px-8 py-5 text-xs font-bold text-slate-500 uppercase tracking-widest">Value</th>
                  <th className="px-8 py-5 text-xs font-bold text-slate-500 uppercase tracking-widest text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {orders.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-8 py-20 text-center">
                      <div className="text-slate-600 mb-4 opacity-20">
                        <i className="fas fa-ghost text-6xl"></i>
                      </div>
                      <p className="text-slate-500 font-medium italic">No active missions detected. Orders appear here after customer checkout.</p>
                    </td>
                  </tr>
                ) : orders.map(o => (
                  <tr key={o.order_id || Math.random()} className="hover:bg-slate-800/40 transition-colors group">
                    <td className="px-8 py-5">
                      <span className="text-xs font-mono text-indigo-400 font-bold block">{o.order_id}</span>
                      <span className="text-[10px] text-slate-500 uppercase tracking-widest">{new Date(o.created_at || Date.now()).toLocaleDateString()}</span>
                    </td>
                    <td className="px-8 py-5 font-bold text-slate-200 group-hover:text-white transition-colors">{o.fullName}</td>
                    <td className="px-8 py-5">
                      <div className="text-sm text-slate-400">{o.email}</div>
                      <div className="text-[10px] text-slate-500 font-mono">{o.phone}</div>
                    </td>
                    <td className="px-8 py-5">
                      <div className="text-sm text-slate-400">{o.city}</div>
                      <div className="text-[10px] text-slate-500 truncate w-32" title={o.address}>{o.address}</div>
                    </td>
                    <td className="px-8 py-5 font-bold text-white text-lg">${Number(o.totalPrice || 0).toLocaleString()}</td>
                    <td className="px-8 py-5 text-right">
                      <button
                        onClick={() => setViewingOrder(o)}
                        className="bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white px-3 py-1.5 rounded-lg border border-slate-700 transition-colors"
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Product Add/Edit Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-2xl rounded-[2.5rem] p-10 max-h-[90vh] overflow-y-auto shadow-2xl relative">
            <div className="flex justify-between items-center mb-10">
              <div>
                <h2 className="text-3xl font-bold text-white font-orbitron uppercase tracking-tighter">
                  {editingProduct ? 'Modify Hardware' : 'New Gear Entry'}
                </h2>
                <p className="text-xs text-slate-500 uppercase tracking-widest mt-1">Uplinking to inventory database...</p>
              </div>
              <button onClick={() => setShowAddModal(false)} className="w-12 h-12 bg-slate-800 text-slate-400 hover:text-white rounded-full flex items-center justify-center transition-all border border-slate-700">
                <i className="fas fa-times text-xl"></i>
              </button>
            </div>
            <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-8"> */}

              {/* NAME */}
              <div className="md:col-span-2 space-y-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">
                  Designation / Model Name
                </label>
                <input
                  required
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-5 py-4 text-white"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              {/* DESCRIPTION */}
              <div className="md:col-span-2 space-y-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">
                  Description
                </label>
                <textarea
                  required
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-5 py-4 text-white"
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              {/* BRAND */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">
                  Manufacturer / Brand
                </label>
                <input
                  required
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-5 py-4 text-white"
                  value={formData.brand}
                  onChange={e => setFormData({ ...formData, brand: e.target.value })}
                />
              </div>

              {/* CATEGORY */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">
                  Category
                </label>
                <select
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-5 py-4 text-white"
                  value={formData.category}
                  onChange={e => setFormData({ ...formData, category: e.target.value as Category })}
                >
                  <option>Telescopes</option>
                  <option>Binoculars</option>
                  <option>Mounts</option>
                  <option>Accessories</option>
                  <option>Astrophotography</option>
                </select>
              </div>

              {/* SKILL LEVEL */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">
                  Skill Level
                </label>
                <select
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-5 py-4 text-white"
                  value={formData.skillLevel}
                  onChange={e => setFormData({ ...formData, skillLevel: e.target.value })}
                >
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Professional</option>
                </select>
              </div>

              {/* PRICE */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">
                  Price
                </label>
                <input
                  type="number"
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-5 py-4 text-white"
                  value={formData.price}
                  onChange={e => setFormData({ ...formData, price: Number(e.target.value) })}
                />
              </div>

              {/* OLD PRICE */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">
                  Old Price
                </label>
                <input
                  type="number"
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-5 py-4 text-white"
                  value={formData.oldPrice || 0}
                  onChange={e => setFormData({ ...formData, oldPrice: Number(e.target.value) })}
                />
              </div>

              {/* STOCK */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">
                  Stock
                </label>
                <input
                  type="number"
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-5 py-4 text-white"
                  value={formData.stock}
                  onChange={e => setFormData({ ...formData, stock: Number(e.target.value) })}
                />
              </div>

              {/* RATING */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">
                  Rating
                </label>
                <input
                  type="number"
                  step="0.1"
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-5 py-4 text-white"
                  value={formData.rating}
                  onChange={e => setFormData({ ...formData, rating: Number(e.target.value) })}
                />
              </div>

              {/* REVIEWS */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">
                  Reviews Count
                </label>
                <input
                  type="number"
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-5 py-4 text-white"
                  value={formData.reviewsCount}
                  onChange={e => setFormData({ ...formData, reviewsCount: Number(e.target.value) })}
                />
              </div>

              {/* SPECIFICATIONS */}
              <div className="md:col-span-2 space-y-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">
                  Specifications (JSON)
                </label>
                <textarea
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-5 py-4 text-white font-mono"
                  value={JSON.stringify(formData.specifications, null, 2)}
                  onChange={e => {
                    try {
                      setFormData({ ...formData, specifications: JSON.parse(e.target.value) })
                    } catch { }
                  }}
                />
              </div>

              {/* IMAGES + FLAGS (KEEP YOUR EXISTING BLOCK BELOW) */}

              <div className="md:col-span-2 space-y-4">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Visual Assets (Base64 Uplink)</label>
                <div className="grid grid-cols-4 gap-4">
                  {formData.images?.map((img, idx) => (
                    <div key={idx} className="relative aspect-square rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 group shadow-lg">
                      <img src={img} alt="" className="w-full h-full object-cover" />
                      <button type="button" onClick={() => removeImage(idx)} className="absolute inset-0 bg-rose-600/80 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all">
                        <i className="fas fa-trash text-white"></i>
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="aspect-square rounded-2xl border-2 border-dashed border-slate-800 flex flex-col items-center justify-center text-slate-600 hover:border-indigo-500 hover:text-indigo-400 hover:bg-indigo-500/5 transition-all"
                  >
                    <i className="fas fa-cloud-upload-alt text-2xl mb-2"></i>
                    <span className="text-[8px] font-bold uppercase tracking-widest">Select Image</span>
                  </button>
                </div>
                <input type="file" multiple accept="image/*" ref={fileInputRef} className="hidden" onChange={handleFileChange} />
              </div>

              <div className="md:col-span-2 flex items-center gap-8 py-2">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <div className={`w-6 h-6 rounded-lg border border-slate-700 flex items-center justify-center transition-all ${formData.isFeatured ? 'bg-indigo-600 border-indigo-600 shadow-lg shadow-indigo-600/20' : 'bg-slate-950 group-hover:border-indigo-500/50'}`}>
                    {formData.isFeatured && <i className="fas fa-check text-[10px] text-white"></i>}
                  </div>
                  <input type="checkbox" checked={formData.isFeatured} onChange={e => setFormData({ ...formData, isFeatured: e.target.checked })} className="hidden" />
                  <span className="text-xs font-bold text-slate-400 group-hover:text-white uppercase tracking-widest">Mark Featured</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <div className={`w-6 h-6 rounded-lg border border-slate-700 flex items-center justify-center transition-all ${formData.isBestSeller ? 'bg-amber-500 border-amber-500 shadow-lg shadow-amber-500/20' : 'bg-slate-950 group-hover:border-amber-500/50'}`}>
                    {formData.isBestSeller && <i className="fas fa-check text-[10px] text-white"></i>}
                  </div>
                  <input type="checkbox" checked={formData.isBestSeller} onChange={e => setFormData({ ...formData, isBestSeller: e.target.checked })} className="hidden" />
                  <span className="text-xs font-bold text-slate-400 group-hover:text-white uppercase tracking-widest">Best Seller</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={isSaving}
                className="md:col-span-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-800 text-white py-5 rounded-2xl font-bold transition-all shadow-xl shadow-indigo-600/30 uppercase tracking-[0.3em] text-sm flex items-center justify-center gap-3"
              >
                {isSaving ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                    Establishing Uplink...
                  </>
                ) : (
                  <>
                    <i className="fas fa-paper-plane"></i>
                    {editingProduct ? 'Commit Modification' : 'Confirm Launch'}
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Mission Dossier (Order Detail) Modal */}
      {viewingOrder && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-lg rounded-[2.5rem] p-10 shadow-2xl relative">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-2xl font-bold text-white font-orbitron uppercase tracking-tighter">Mission Dossier</h2>
                <p className="text-[10px] font-mono text-indigo-400 mt-1">{viewingOrder.order_id}</p>
              </div>
              <button onClick={() => setViewingOrder(null)} className="w-10 h-10 bg-slate-800 text-slate-400 hover:text-white rounded-full flex items-center justify-center border border-slate-700">
                <i className="fas fa-times"></i>
              </button>
            </div>

            <div className="space-y-6">
              <div className="bg-slate-950/50 p-6 rounded-2xl border border-slate-800">
                <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-4">Buyer Intelligence</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-slate-500">Full Name</span> <span className="text-white font-bold">{viewingOrder.full_name}</span></div>
                  <div className="flex justify-between"><span className="text-slate-500">Comms Link</span> <span className="text-white">{viewingOrder.email}</span></div>
                  <div className="flex justify-between"><span className="text-slate-500">Contact Num</span> <span className="text-white font-mono">{viewingOrder.phone}</span></div>
                  <div className="flex justify-between items-start gap-4"><span className="text-slate-500">Deployment</span> <span className="text-white text-right">{viewingOrder.address}, {viewingOrder.city}</span></div>
                </div>
              </div>

              <div className="bg-slate-950/50 p-6 rounded-2xl border border-slate-800">
                <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-4">Cargo manifest</h4>
                <div className="space-y-3 max-h-40 overflow-y-auto pr-2 custom-scrollbar">
                  {(Array.isArray(viewingOrder.items_json) ? viewingOrder.items_json : []).map((item: any, idx: number) => (
                    <div key={idx} className="flex justify-between items-center text-sm border-b border-slate-800 pb-2 last:border-0 last:pb-0">
                      <div>
                        <span className="text-white font-bold block">{item.name}</span>
                        <span className="text-[10px] text-slate-500">Qty: {item.quantity}</span>
                      </div>
                      <span className="text-indigo-400 font-mono font-bold">${(item.price * item.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-slate-700 flex justify-between items-center font-bold">
                  <span className="text-slate-400 uppercase text-xs tracking-widest">Total Transaction</span>
                  <span className="text-white text-xl font-orbitron">${Number(viewingOrder.totalPrice || 0).toLocaleString()}</span>
                </div>
              </div>

              <button
                onClick={() => setViewingOrder(null)}
                className="w-full bg-slate-800 hover:bg-slate-700 text-white py-4 rounded-xl font-bold uppercase tracking-widest text-xs transition-colors"
              >
                Close Archive
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
