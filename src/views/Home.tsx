import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Search, ShoppingCart, Eye, Star, ArrowRight } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../constants';
import { ProductCard } from '../components/ProductCard';
import { Product } from '../types';
import { Button } from '../components/UI';
import apiClient from '../services/apiClient';

interface HomeViewProps {
  onNavigate: (view: string) => void;
  onViewProduct: (id: string) => void;
  onAddToCart: (product: Product) => void;
  key?: string;
}

export const HomeView = ({ onNavigate, onViewProduct, onAddToCart }: HomeViewProps) => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const products = await apiClient.getProducts();
        // Filter featured products from API response
        const featured = products.filter((p: any) => p.isBestseller).slice(0, 4);
        setFeaturedProducts(featured.length > 0 ? featured : products.slice(0, 4));
      } catch (error) {
        console.error('Failed to load featured products:', error);
        // Fallback to mock data if API fails
        setFeaturedProducts(PRODUCTS.filter(p => p.isBestseller).slice(0, 4));
      } finally {
        setIsLoading(false);
      }
    };

    loadProducts();
  }, []);

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center overflow-hidden bg-shopez-accent/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h1 className="text-7xl md:text-9xl font-serif font-black text-shopez-primary leading-[0.8] tracking-tighter">
              retro <br /> futurism
            </h1>
            <p className="text-xl text-shopez-secondary max-w-md lowercase leading-relaxed">
              minimalist design meets 1970s nostalgia. explore our curated collection of space-age furniture and tech.
            </p>
            <div className="flex space-x-4">
              <Button onClick={() => onNavigate('products')} variant="primary" className="text-lg px-12 py-4">
                shop catalog
              </Button>
              <Button onClick={() => onNavigate('designer')} variant="ghost" className="text-lg px-12 py-4">
                view designer
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative aspect-square"
          >
            <div className="absolute inset-0 bg-shopez-primary/10 rounded-full blur-3xl" />
            <img 
              src="https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=800"
              alt="Hero Product"
              className="relative z-10 w-full h-full object-contain drop-shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-serif font-black text-shopez-text">categories</h2>
            <p className="text-shopez-secondary lowercase">browse by space-age departments</p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {CATEGORIES.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onClick={() => onNavigate(`products:${category.id}`)}
              className="group cursor-pointer space-y-4"
            >
              <div className="aspect-[4/5] rounded-retro overflow-hidden bg-white shopez-border group-hover:shopez-shadow transition-all duration-500">
                <img 
                  src={category.image} 
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="text-xl font-serif font-black text-center group-hover:text-shopez-primary transition-colors">
                {category.name}
              </h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-serif font-black text-shopez-text text-center md:text-left">featured icons</h2>
            <p className="text-shopez-secondary lowercase text-center md:text-left">our most loved space-age pieces</p>
          </div>
          <Button onClick={() => onNavigate('products')} variant="ghost" className="hidden md:block">
            view all products
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {featuredProducts.map((product, index) => (
            <ProductCard 
              key={product.id || product._id || index} 
              product={product} 
              onView={onViewProduct}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </section>
    </div>
  );
};
