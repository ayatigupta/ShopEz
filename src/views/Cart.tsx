import { useState } from 'react';
import React from 'react';
import { motion } from 'motion/react';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, ChevronLeft, ShieldCheck } from 'lucide-react';
import { Product } from '../types';
import { Button } from '../components/UI';

interface CartViewProps {
  cart: { product: Product; quantity: number }[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onCheckout: () => void;
  onBack: () => void;
  key?: string;
}

export const CartView = ({ cart, onUpdateQuantity, onRemove, onCheckout, onBack }: CartViewProps) => {
  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping = subtotal > 500 ? 0 : 50;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-8">
        <div className="circle-button w-32 h-32 bg-shopez-bg text-shopez-secondary mx-auto">
          <ShoppingBag size={48} />
        </div>
        <div className="space-y-2">
          <h2 className="text-5xl font-serif font-black text-shopez-text">your cart is empty</h2>
          <p className="text-shopez-secondary max-w-xs mx-auto lowercase">looks like you haven't added any space-age pieces yet.</p>
        </div>
        <Button onClick={onBack} variant="primary" className="px-12">start shopping</Button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="flex items-center gap-6">
        <button onClick={onBack} className="circle-button bg-white shopez-border text-shopez-secondary hover:text-shopez-primary">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-6xl font-serif font-black text-shopez-text">shopping cart</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-8">
          {cart.map((item) => (
            <motion.div 
              key={item.product.id} 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex gap-8 p-6 bg-white rounded-retro shopez-border shopez-shadow"
            >
              <div className="w-32 h-32 md:w-40 md:h-40 bg-shopez-bg rounded-2xl overflow-hidden shrink-0 p-4">
                <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
              </div>
              <div className="flex-1 flex flex-col justify-between py-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-serif font-black text-shopez-text">{item.product.name}</h3>
                    <p className="text-[10px] font-bold text-shopez-secondary uppercase tracking-widest">{item.product.category}</p>
                  </div>
                  <button 
                    onClick={() => onRemove(item.product.id)} 
                    className="circle-button w-10 h-10 bg-shopez-danger/10 text-shopez-danger hover:bg-shopez-danger hover:text-white"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
                <div className="flex items-center justify-between mt-6">
                  <div className="flex items-center bg-shopez-bg rounded-full p-1 border shopez-border">
                    <button onClick={() => onUpdateQuantity(item.product.id, -1)} className="circle-button w-8 h-8 hover:bg-white">-</button>
                    <span className="font-bold w-8 text-center text-sm">{item.quantity}</span>
                    <button onClick={() => onUpdateQuantity(item.product.id, 1)} className="circle-button w-8 h-8 hover:bg-white">+</button>
                  </div>
                  <span className="text-2xl font-bold text-shopez-primary">${item.product.price * item.quantity}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Summary */}
        <aside className="space-y-8">
          <div className="bg-white p-10 rounded-retro shopez-border shopez-shadow space-y-8">
            <h3 className="text-3xl font-serif font-black text-shopez-text border-b shopez-border pb-6">summary</h3>
            <div className="space-y-6 lowercase">
              <div className="flex justify-between text-shopez-secondary">
                <span>subtotal</span>
                <span className="font-bold text-shopez-text">${subtotal}</span>
              </div>
              <div className="flex justify-between text-shopez-secondary">
                <span>shipping</span>
                <span className="font-bold text-shopez-text">{shipping === 0 ? 'free' : `$${shipping}`}</span>
              </div>
              <div className="flex justify-between text-2xl font-black text-shopez-primary border-t shopez-border pt-6">
                <span>total</span>
                <span>${total}</span>
              </div>
            </div>
            <Button onClick={onCheckout} className="w-full py-5 text-lg">
              checkout
            </Button>
          </div>

          <div className="bg-shopez-accent/10 p-8 rounded-retro flex items-start gap-4 border border-shopez-accent/20">
            <div className="circle-button bg-white text-shopez-accent">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h4 className="text-sm font-black text-shopez-accent uppercase tracking-tight">secure checkout</h4>
              <p className="text-xs text-shopez-secondary mt-1 lowercase leading-relaxed">your payment information is encrypted and secure with shopez.</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
