
import React, { useState, useEffect, useCallback } from 'react';
import { HashRouter as Router, Routes, Route, useLocation, Navigate, useNavigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { ProductDetails } from './pages/ProductDetails';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { Advisor } from './pages/Advisor';
import { AdminDashboard } from './pages/AdminDashboard';
import { Login } from './pages/Login';
import { Product, CartItem, User } from './types';
import { api } from './services/api';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {

  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('stellar-cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('stellar-user');
    return saved ? JSON.parse(saved) : null;
  });

  const loadAllData = useCallback(async () => {
    try {
      const [prodData, orderData] = await Promise.all([
        api.getProducts(),
        api.getOrders()
      ]);
      setProducts(prodData);
      setOrders(orderData);
    } catch (err) {
      console.error("Failed to load EyeVision data", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAllData();
  }, [loadAllData]);

  useEffect(() => {
    localStorage.setItem('stellar-cart', JSON.stringify(cart));
  }, [cart]);


  const addToCart = (product: Product) => {
    const existing = cart.find(i => i.id === product.id);

    if (existing && existing.quantity >= product.stock) {
      alert("No more stock available");
      return;
    }

    setCart(prev => {
      if (existing) {
        return prev.map(i =>
          i.id === product.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateCartQty = async (id: string, delta: number) => {
    const product = products.find(p => p.id === id);
    const cartItem = cart.find(i => i.id === id);

    if (!product || !cartItem) return;

    const newQty = cartItem.quantity + delta;

    // ❗ Prevent going below 1
    if (newQty < 1) return;

    // ❗ Prevent exceeding stock
    if (newQty > product.stock) {
      alert("Only " + product.stock + " items available in stock");
      return;
    }

    setCart(prev =>
      prev.map(item =>
        item.id === id ? { ...item, quantity: newQty } : item
      )
    );
  };


  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const clearCart = () => setCart([]);

  const handleLogin = (u: User) => {
    setUser(u);
    localStorage.setItem('stellar-user', JSON.stringify(u));
  };

  // const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('stellar-user');
    // navigate('/');
  };

  const addProduct = async (p: Partial<Product>) => {
    const created = await api.addProduct(p);
    setProducts(prev => [...prev, created]);
  };

  const deleteProduct = async (id: string) => {
    await api.deleteProduct(id);
    setProducts(prev => prev.filter(p => p.id !== id));
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const updateProduct = async (p: Product) => {
    const updated = await api.updateProduct(p.id, p);
    setProducts(prev => prev.map(old => old.id === p.id ? updated : old));
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Navbar cartCount={cart.reduce((s, i) => s + i.quantity, 0)} userRole={user?.role || null} onLogout={handleLogout} />
        <main className="flex-1">
          {isLoading ? (
            <div className="flex items-center justify-center h-[60vh]">
              <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : (
            <Routes>
              <Route path="/" element={<Home onAddToCart={addToCart} products={products} />} />
              <Route path="/shop" element={<Shop onAddToCart={addToCart} products={products} />} />
              <Route path="/product/:id" element={<ProductDetails onAddToCart={addToCart} products={products} />} />
              <Route path="/cart" element={<Cart items={cart} onUpdateQty={updateCartQty} onRemove={removeFromCart} />} />
              <Route path="/checkout" element={<Checkout items={cart} onClearCart={clearCart} />} />
              <Route path="/advisor" element={<Advisor />} />
              <Route path="/login" element={<Login onLogin={handleLogin} />} />
              <Route path="/admin" element={
                user?.role === 'admin' ? (
                  <div className="flex min-h-[calc(100vh-73px)]">
                    <aside className="w-64 bg-slate-900 border-r border-slate-800 p-6 hidden md:block">
                      <div className="space-y-4">
                        <div className="px-4 py-3 rounded-xl bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 font-bold flex items-center gap-3">
                          <i className="fas fa-user-shield"></i> Admin Panel
                        </div>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest px-4 pt-4">Database Tools</p>
                        <button onClick={loadAllData} className="w-full text-left p-4 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors flex items-center gap-3 font-semibold">
                          <i className="fas fa-sync"></i> Refresh Data
                        </button>
                        <button onClick={handleLogout} className="w-full text-left p-4 rounded-xl text-rose-400 hover:bg-rose-400/10 transition-colors mt-10 flex items-center gap-3 font-semibold">
                          <i className="fas fa-sign-out-alt"></i> Logout System
                        </button>
                      </div>
                    </aside>
                    <main className="flex-1 p-8 md:p-12">
                      <AdminDashboard
                        products={products}
                        orders={orders}
                        onAddProduct={addProduct}
                        onDeleteProduct={deleteProduct}
                        onUpdateProduct={updateProduct}
                        onRefresh={loadAllData}
                      />
                    </main>
                  </div>
                ) : <Navigate to="/" replace />
              } />
            </Routes>
          )}
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
