import React, { useState } from 'react';
import { Search, ShoppingCart, User, Menu, X, LogOut, Shield } from 'lucide-react';
import { Button } from './UI';

interface NavbarProps {
  onNavigate: (view: string) => void;
  currentView: string;
  cartCount: number;
  user: any;
  onLogout: () => void;
  key?: string;
}

export const Navbar = ({ onNavigate, currentView, cartCount, user, onLogout }: NavbarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onNavigate(`search:${searchQuery}`);
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-shopez-bg/80 backdrop-blur-md border-b shopez-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <div className="flex items-center">
            <button 
              onClick={() => onNavigate('home')}
              className="text-3xl font-serif font-black text-shopez-primary tracking-tighter"
            >
              shopez
            </button>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center bg-white/50 p-1 rounded-full shopez-border">
            {['home', 'products', 'designer'].map((view) => (
              <button
                key={view}
                onClick={() => onNavigate(view)}
                className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                  currentView === view ? 'bg-shopez-primary text-white' : 'text-shopez-secondary hover:bg-shopez-bg'
                }`}
              >
                {view}
              </button>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-40 focus:w-64 transition-all pl-10 pr-4 py-2 rounded-full bg-white shopez-border text-xs focus:ring-2 focus:ring-shopez-primary outline-none"
              />
              <Search className="absolute left-3 top-2 text-shopez-secondary" size={16} />
            </form>
            
            <button 
              onClick={() => onNavigate('cart')}
              className="circle-button bg-white shopez-border text-shopez-secondary hover:text-shopez-primary"
            >
              <div className="relative">
                <ShoppingCart size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-shopez-primary text-white text-[8px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </div>
            </button>

            {user ? (
              <div className="flex items-center space-x-2">
                <button 
                  onClick={() => onNavigate('profile')}
                  className="circle-button bg-white shopez-border text-shopez-secondary hover:text-shopez-primary"
                >
                  <User size={20} />
                </button>
                <button 
                  onClick={onLogout}
                  className="circle-button bg-white shopez-border text-shopez-secondary hover:text-shopez-danger"
                >
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <Button onClick={() => onNavigate('login')} variant="primary" className="text-xs">
                login
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <button 
              onClick={() => onNavigate('cart')}
              className="circle-button bg-white shopez-border text-shopez-secondary"
            >
              <ShoppingCart size={20} />
            </button>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="circle-button bg-white shopez-border text-shopez-secondary"
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t shopez-border px-4 py-4 space-y-4">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg bg-shopez-bg border-none focus:ring-2 focus:ring-shopez-primary text-sm"
            />
            <Search className="absolute left-3 top-2.5 text-shopez-secondary" size={18} />
          </form>
          <div className="flex flex-col space-y-2">
            <button onClick={() => { onNavigate('products'); setIsMenuOpen(false); }} className="text-left px-4 py-2 text-sm font-medium text-shopez-secondary hover:bg-shopez-bg rounded-lg">Products</button>
            {user ? (
              <>
                <button onClick={() => { onNavigate('profile'); setIsMenuOpen(false); }} className="text-left px-4 py-2 text-sm font-medium text-shopez-secondary hover:bg-shopez-bg rounded-lg">Profile</button>
                {user.role === 'admin' && (
                  <button onClick={() => { onNavigate('admin'); setIsMenuOpen(false); }} className="text-left px-4 py-2 text-sm font-medium text-shopez-secondary hover:bg-shopez-bg rounded-lg">Admin Dashboard</button>
                )}
                <button onClick={() => { onLogout(); setIsMenuOpen(false); }} className="text-left px-4 py-2 text-sm font-medium text-shopez-danger hover:bg-red-50 rounded-lg">Logout</button>
              </>
            ) : (
              <button onClick={() => { onNavigate('login'); setIsMenuOpen(false); }} className="text-left px-4 py-2 text-sm font-medium text-shopez-primary hover:bg-blue-50 rounded-lg">Login</button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
