import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Star, ShoppingCart, ShieldCheck, Truck, RefreshCw, ChevronRight, Minus, Plus, Heart } from 'lucide-react';
import { Product } from '../types';
import { Button } from '../components/UI';
import { PRODUCTS } from '../constants';
import { ProductCard } from '../components/ProductCard';

interface ProductDetailViewProps {
  product: Product;
  onAddToCart: (product: Product, quantity: number) => void;
  onViewProduct: (id: string) => void;
  key?: string;
}

export const ProductDetailView = ({ product, onAddToCart, onViewProduct }: ProductDetailViewProps) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const relatedProducts = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-20">
      <div className="grid md:grid-cols-2 gap-16 items-start">
        {/* Image Gallery */}
        <div className="space-y-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="aspect-square rounded-retro overflow-hidden bg-white shopez-border shopez-shadow p-12"
          >
            <img 
              src={product.images[selectedImage]} 
              alt={product.name}
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImage(idx)}
                className={`w-24 aspect-square rounded-2xl overflow-hidden shopez-border transition-all ${selectedImage === idx ? 'ring-2 ring-shopez-primary' : 'opacity-50 hover:opacity-100'}`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <span className="bg-shopez-accent/20 text-shopez-text text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                {product.category}
              </span>
              <div className="flex items-center text-shopez-accent">
                <Star size={16} fill="currentColor" />
                <span className="text-sm font-bold ml-1">{product.rating} ({product.reviews} reviews)</span>
              </div>
            </div>
            <h1 className="text-6xl font-serif font-black text-shopez-text leading-tight">{product.name}</h1>
            <p className="text-4xl font-bold text-shopez-primary">${product.price}</p>
          </div>

          <p className="text-shopez-secondary text-lg leading-relaxed lowercase">
            {product.description}
          </p>

          <div className="space-y-6">
            <div className="flex items-center space-x-6">
              <div className="flex items-center bg-white shopez-border rounded-full p-1">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="circle-button w-10 h-10 hover:bg-shopez-bg"
                >
                  -
                </button>
                <span className="w-12 text-center font-bold">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="circle-button w-10 h-10 hover:bg-shopez-bg"
                >
                  +
                </button>
              </div>
              <Button 
                onClick={() => onAddToCart(product, quantity)}
                variant="primary"
                className="flex-1 py-4 text-lg"
              >
                add to cart
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-8 border-t shopez-border">
            {product.features.map((feature, idx) => (
              <div key={idx} className="flex items-center space-x-2 text-sm text-shopez-secondary">
                <div className="w-1.5 h-1.5 rounded-full bg-shopez-primary" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="space-y-12">
          <h2 className="text-4xl font-serif font-black text-shopez-text">you might also like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {relatedProducts.map((p, index) => (
              <ProductCard 
                key={p.id || p._id || index} 
                product={p} 
                onView={onViewProduct}
                onAddToCart={() => onAddToCart(p, 1)}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
