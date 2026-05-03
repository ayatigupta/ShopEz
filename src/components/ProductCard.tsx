import React from 'react';
import { Star, ShoppingCart, Eye } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onView: (id: string) => void;
  onAddToCart: (product: Product) => void;
  key?: string;
}

export const ProductCard = ({ product, onView, onAddToCart }: ProductCardProps) => {
  // Soft background colors based on category or random
  const bgColors = ['bg-shopez-sky/20', 'bg-shopez-accent/20', 'bg-shopez-secondary/20', 'bg-shopez-sage/20'];
  const productId = product.id || product._id || '';
  const bgColor = bgColors[productId.length % bgColors.length];

  return (
    <div className="group space-y-4">
      {/* Image Container */}
      <div className={`relative aspect-square rounded-retro overflow-hidden ${bgColor} transition-all duration-500 group-hover:shopez-shadow`}>
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-contain p-8 group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        {product.badge && (
          <div className="absolute top-4 left-4 bg-shopez-primary text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
            {product.badge}
          </div>
        )}
        
        {/* Quick Actions Overlay */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-3">
          <button 
            onClick={() => onView(productId)}
            className="circle-button bg-white text-shopez-text shadow-lg hover:bg-shopez-primary hover:text-white"
          >
            <Eye size={20} />
          </button>
          <button 
            onClick={() => onAddToCart(product)}
            className="circle-button bg-white text-shopez-text shadow-lg hover:bg-shopez-primary hover:text-white"
          >
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="px-2 text-center">
        <h3 
          onClick={() => onView(productId)}
          className="text-xl font-serif font-black text-shopez-text mb-1 cursor-pointer hover:text-shopez-primary transition-colors"
        >
          {product.name}
        </h3>
        <div className="flex items-center justify-center gap-2">
          <span className="text-lg font-bold text-shopez-primary">${product.price}</span>
          <div className="flex items-center text-shopez-accent">
            <Star size={12} fill="currentColor" />
            <span className="text-xs font-bold ml-1">{product.rating}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
