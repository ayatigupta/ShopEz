import React, { useState, useMemo, useEffect } from 'react';
import { motion } from 'motion/react';
import { Filter, ChevronDown, Search, X } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../constants';
import { ProductCard } from '../components/ProductCard';
import { Product } from '../types';
import { Button } from '../components/UI';
import apiClient from '../services/apiClient';

interface ProductListViewProps {
  onViewProduct: (id: string) => void;
  onAddToCart: (product: Product) => void;
  initialCategory?: string;
  searchQuery?: string;
  key?: string;
}

export const ProductListView = ({ onViewProduct, onAddToCart, initialCategory, searchQuery }: ProductListViewProps) => {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory || 'all');
  const [sortBy, setSortBy] = useState('newest');
  const [priceRange, setPriceRange] = useState(2000);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const products = await apiClient.getProducts();
        setAllProducts(products);
      } catch (error) {
        console.error('Failed to load products:', error);
        // Fallback to mock data
        setAllProducts(PRODUCTS);
      } finally {
        setIsLoading(false);
      }
    };

    loadProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    const productsToFilter = allProducts.length > 0 ? allProducts : PRODUCTS;
    return productsToFilter.filter(p => {
      const matchesCategory = selectedCategory === 'all' || p.category.toLowerCase() === selectedCategory.toLowerCase();
      const matchesSearch = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPrice = p.price <= priceRange;
      return matchesCategory && matchesSearch && matchesPrice;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });
  }, [allProducts, selectedCategory, searchQuery, priceRange, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 space-y-10">
          <div className="space-y-6">
            <h3 className="text-2xl font-serif font-black text-shopez-text flex items-center gap-2">
              <Filter size={20} /> filters
            </h3>
            
            <div className="space-y-8">
              {/* Category Filter */}
              <div className="space-y-4">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-shopez-secondary">category</h4>
                <div className="flex flex-wrap gap-2">
                  <button 
                    onClick={() => setSelectedCategory('all')}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${selectedCategory === 'all' ? 'bg-shopez-primary text-white' : 'bg-white shopez-border text-shopez-secondary hover:bg-shopez-bg'}`}
                  >
                    all
                  </button>
                  {CATEGORIES.map(cat => (
                    <button 
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${selectedCategory === cat.id ? 'bg-shopez-primary text-white' : 'bg-white shopez-border text-shopez-secondary hover:bg-shopez-bg'}`}
                    >
                      {cat.name.toLowerCase()}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-shopez-secondary">max price</h4>
                  <span className="text-xs font-bold text-shopez-primary">${priceRange}</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="2000" 
                  step="50"
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full h-1.5 bg-white shopez-border rounded-full appearance-none cursor-pointer accent-shopez-primary"
                />
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 space-y-12">
          {/* Header & Sorting */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b shopez-border pb-8">
            <div className="space-y-2">
              <h1 className="text-5xl font-serif font-black text-shopez-text">
                {searchQuery ? `results for "${searchQuery}"` : selectedCategory === 'all' ? 'all products' : CATEGORIES.find(c => c.id === selectedCategory)?.name.toLowerCase()}
              </h1>
              <p className="text-shopez-secondary lowercase">{filteredProducts.length} items found</p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[10px] font-bold uppercase tracking-widest text-shopez-secondary">sort by</span>
              <div className="relative">
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-white shopez-border rounded-full pl-6 pr-12 py-2 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-shopez-primary lowercase"
                >
                  <option value="newest">newest</option>
                  <option value="price-low">price: low to high</option>
                  <option value="price-high">price: high to low</option>
                  <option value="rating">best rating</option>
                </select>
                <ChevronDown className="absolute right-4 top-2.5 text-shopez-secondary pointer-events-none" size={14} />
              </div>
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
              {filteredProducts.map((product, index) => (
                <ProductCard 
                  key={product.id || product._id || index} 
                  product={product} 
                  onView={onViewProduct} 
                  onAddToCart={onAddToCart} 
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center space-y-6">
              <div className="circle-button w-24 h-24 bg-shopez-bg text-shopez-secondary">
                <Search size={40} />
              </div>
              <div className="space-y-2">
                <h3 className="text-3xl font-serif font-black text-shopez-text">no results found</h3>
                <p className="text-shopez-secondary max-w-xs mx-auto lowercase">we couldn't find any space-age pieces matching your criteria.</p>
              </div>
              <Button 
                onClick={() => { setSelectedCategory('all'); setPriceRange(2000); }}
                variant="ghost"
              >
                clear all filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
