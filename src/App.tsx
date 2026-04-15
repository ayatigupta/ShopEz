import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HomeView } from './views/Home';
import { ProductListView } from './views/ProductList';
import { ProductDetailView } from './views/ProductDetail';
import { AuthView } from './views/Auth';
import { CartView } from './views/Cart';
import { CheckoutView } from './views/Checkout';
import { AdminDashboardView } from './views/AdminDashboard';
import { PRODUCTS } from './constants';
import { Product, User } from './types';
import { CheckCircle2, Package, ArrowRight } from 'lucide-react';
import { Button } from './components/UI';

export default function App() {
  const [currentView, setCurrentView] = useState('home');
  const [user, setUser] = useState<User | null>(null);
  const [cart, setCart] = useState<{ product: Product; quantity: number }[]>([]);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [lastOrder, setLastOrder] = useState<any>(null);

  // Navigation logic
  const handleNavigate = (view: string) => {
    if (view.startsWith('search:')) {
      setSearchQuery(view.split(':')[1]);
      setCurrentView('products');
    } else if (view.startsWith('category:')) {
      setSelectedCategory(view.split(':')[1]);
      setSearchQuery('');
      setCurrentView('products');
    } else {
      setCurrentView(view);
      if (view !== 'products') {
        setSearchQuery('');
        setSelectedCategory('all');
      }
    }
    window.scrollTo(0, 0);
  };

  const handleViewProduct = (id: string) => {
    setSelectedProductId(id);
    setCurrentView('product-detail');
    window.scrollTo(0, 0);
  };

  const handleAddToCart = (product: Product, quantity: number = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + quantity } : item);
      }
      return [...prev, { product, quantity }];
    });
  };

  const handleUpdateCartQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => 
      item.product.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ));
  };

  const handleRemoveFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.product.id !== id));
  };

  const handleAuthSuccess = (userData: User) => {
    setUser(userData);
    setCurrentView('home');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('home');
  };

  const handleOrderComplete = (orderData: any) => {
    setLastOrder(orderData);
    setCart([]);
    setCurrentView('order-confirmation');
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-shopez-bg">
      <Navbar 
        onNavigate={handleNavigate} 
        currentView={currentView} 
        cartCount={cartCount} 
        user={user}
        onLogout={handleLogout}
      />

      <main className="flex-1 pt-8">
        <AnimatePresence mode="wait">
          {currentView === 'home' && (
            <HomeView 
              key="home"
              onNavigate={handleNavigate} 
              onViewProduct={handleViewProduct}
              onAddToCart={(p) => handleAddToCart(p, 1)}
            />
          )}

          {currentView === 'products' && (
            <ProductListView 
              key="products"
              onViewProduct={handleViewProduct}
              onAddToCart={(p) => handleAddToCart(p, 1)}
              initialCategory={selectedCategory}
              searchQuery={searchQuery}
            />
          )}

          {currentView === 'product-detail' && selectedProductId && (
            <ProductDetailView 
              key="detail"
              product={PRODUCTS.find(p => p.id === selectedProductId)!}
              onAddToCart={handleAddToCart}
              onViewProduct={handleViewProduct}
            />
          )}

          {(currentView === 'login' || currentView === 'signup') && (
            <AuthView 
              key="auth"
              mode={currentView as 'login' | 'signup'}
              onAuthSuccess={handleAuthSuccess}
              onSwitchMode={(mode) => setCurrentView(mode)}
            />
          )}

          {currentView === 'cart' && (
            <CartView 
              key="cart"
              cart={cart}
              onUpdateQuantity={handleUpdateCartQuantity}
              onRemove={handleRemoveFromCart}
              onCheckout={() => handleNavigate('checkout')}
              onBack={() => handleNavigate('products')}
            />
          )}

          {currentView === 'checkout' && (
            <CheckoutView 
              key="checkout"
              cart={cart}
              onComplete={handleOrderComplete}
              onBack={() => handleNavigate('cart')}
            />
          )}

          {currentView === 'order-confirmation' && lastOrder && (
            <motion.div 
              key="confirmation"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-2xl mx-auto px-4 py-20 text-center space-y-8"
            >
              <div className="w-24 h-24 bg-shopez-success/10 text-shopez-success rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 size={48} />
              </div>
              <div className="space-y-2">
                <h1 className="text-4xl font-serif font-bold">Order Confirmed!</h1>
                <p className="text-shopez-secondary">Thank you for shopping with ShopEZ. Your order has been placed successfully.</p>
              </div>
              <div className="bg-white p-8 rounded-3xl shopez-border shopez-shadow text-left space-y-4">
                <div className="flex justify-between items-center border-b shopez-border pb-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-shopez-secondary">Order ID</span>
                  <span className="font-mono font-bold">{lastOrder.id}</span>
                </div>
                <div className="flex justify-between items-center border-b shopez-border pb-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-shopez-secondary">Total Paid</span>
                  <span className="font-bold text-shopez-primary">${lastOrder.total}</span>
                </div>
                <div className="flex items-center gap-4 pt-2">
                  <div className="p-3 bg-shopez-bg rounded-xl text-shopez-secondary">
                    <Package size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold">Estimated Delivery</h4>
                    <p className="text-xs text-shopez-secondary">Arriving by {new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>
              <Button onClick={() => handleNavigate('home')} className="flex items-center gap-2 mx-auto">
                Continue Shopping <ArrowRight size={18} />
              </Button>
            </motion.div>
          )}

          {currentView === 'admin' && user?.role === 'admin' && (
            <AdminDashboardView key="admin" />
          )}

          {/* Fallback for views not yet fully implemented */}
          {['profile', 'order-history'].includes(currentView) && (
            <motion.div 
              key="fallback"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4"
            >
              <h2 className="text-3xl font-serif font-bold">Coming Soon</h2>
              <p className="text-shopez-secondary">The {currentView} page is currently under development.</p>
              <button onClick={() => handleNavigate('home')} className="text-shopez-primary font-bold hover:underline">Return Home</button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="bg-white border-t shopez-border py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <h2 className="text-2xl font-serif font-black text-shopez-primary">ShopEZ</h2>
            <p className="text-sm text-shopez-secondary">Your one-stop destination for secure and effortless shopping.</p>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-shopez-text mb-6">Shop</h4>
            <ul className="space-y-3 text-sm text-shopez-secondary">
              <li><button onClick={() => handleNavigate('category:electronics')}>Electronics</button></li>
              <li><button onClick={() => handleNavigate('category:fashion')}>Fashion</button></li>
              <li><button onClick={() => handleNavigate('products')}>All Products</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-shopez-text mb-6">Support</h4>
            <ul className="space-y-3 text-sm text-shopez-secondary">
              <li>Help Center</li>
              <li>Track Order</li>
              <li>Returns</li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-shopez-text mb-6">Contact</h4>
            <p className="text-sm text-shopez-secondary">support@shopez.com</p>
            <p className="text-sm text-shopez-secondary">+1 (555) 000-0000</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 pt-12 mt-12 border-t shopez-border text-center">
          <p className="text-[10px] text-shopez-secondary uppercase tracking-widest">© 2025 ShopEZ Secure E-Commerce. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
