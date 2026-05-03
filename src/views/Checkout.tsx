import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CreditCard, MapPin, Truck, CheckCircle2, ArrowRight, AlertCircle } from 'lucide-react';
import { Button } from '../components/UI';
import { Product } from '../types';
import apiClient from '../services/apiClient';

interface CheckoutViewProps {
  cart: { product: Product; quantity: number }[];
  onComplete: (orderData: any) => void;
  onBack: () => void;
  key?: string;
}

export const CheckoutView = ({ cart, onComplete, onBack }: CheckoutViewProps) => {
  const [step, setStep] = useState(1);
  const [address, setAddress] = useState({ name: '', street: '', city: '', zip: '' });
  const [payment, setPayment] = useState({ method: 'card', details: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const total = subtotal + (subtotal > 500 ? 0 : 50);

  const handleFinish = async () => {
    setIsLoading(true);
    setError('');
    
    try {
      // Prepare order items
      const orderItems = cart.map(item => ({
        productId: item.product.id,
        quantity: item.quantity,
        price: item.product.price
      }));

      // Create order via API
      const response = await apiClient.createOrder(
        orderItems,
        total,
        `${address.street}, ${address.city} ${address.zip}`
      );

      onComplete({
        ...response,
        date: new Date().toLocaleDateString()
      });
    } catch (err: any) {
      setError(err.message || 'Failed to create order. Please try again.');
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="max-w-4xl mx-auto px-4 pb-20"
    >
      <div className="flex items-center justify-between mb-12">
        <h1 className="text-4xl font-serif font-bold">Checkout</h1>
        <div className="flex items-center gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                step >= i ? 'bg-shopez-primary text-white' : 'bg-shopez-bg text-shopez-secondary'
              }`}>
                {step > i ? <CheckCircle2 size={16} /> : i}
              </div>
              {i < 3 && <div className={`w-8 h-0.5 ${step > i ? 'bg-shopez-primary' : 'bg-shopez-bg'}`} />}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="md:col-span-2 space-y-8">
          {error && (
            <div className="bg-shopez-danger/10 text-shopez-danger p-4 rounded-2xl flex items-start gap-3 text-xs font-bold lowercase">
              <AlertCircle size={18} className="shrink-0" />
              <p>{error}</p>
            </div>
          )}
          {step === 1 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <h2 className="text-2xl font-serif font-bold flex items-center gap-2">
                <MapPin className="text-shopez-primary" /> Shipping Address
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input type="text" placeholder="Full Name" className="p-3 rounded-xl bg-shopez-bg border-none text-sm" value={address.name} onChange={e => setAddress({...address, name: e.target.value})} />
                <input type="text" placeholder="Street Address" className="p-3 rounded-xl bg-shopez-bg border-none text-sm" value={address.street} onChange={e => setAddress({...address, street: e.target.value})} />
                <input type="text" placeholder="City" className="p-3 rounded-xl bg-shopez-bg border-none text-sm" value={address.city} onChange={e => setAddress({...address, city: e.target.value})} />
                <input type="text" placeholder="ZIP Code" className="p-3 rounded-xl bg-shopez-bg border-none text-sm" value={address.zip} onChange={e => setAddress({...address, zip: e.target.value})} />
              </div>
              <Button onClick={() => setStep(2)} className="w-full">Continue to Payment</Button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <h2 className="text-2xl font-serif font-bold flex items-center gap-2">
                <CreditCard className="text-shopez-primary" /> Payment Method
              </h2>
              <div className="space-y-4">
                {['Card', 'UPI', 'Net Banking'].map(m => (
                  <button 
                    key={m}
                    onClick={() => setPayment({...payment, method: m.toLowerCase()})}
                    className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                      payment.method === m.toLowerCase() ? 'border-shopez-primary bg-blue-50' : 'shopez-border'
                    }`}
                  >
                    <span className="font-bold">{m}</span>
                  </button>
                ))}
              </div>
              <div className="flex gap-4">
                <Button variant="ghost" onClick={() => setStep(1)}>Back</Button>
                <Button onClick={() => setStep(3)} className="flex-1">Review Order</Button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <h2 className="text-2xl font-serif font-bold flex items-center gap-2">
                <Truck className="text-shopez-primary" /> Review & Confirm
              </h2>
              <div className="p-6 bg-white rounded-2xl shopez-border space-y-4">
                <div>
                  <h4 className="text-xs font-bold uppercase text-shopez-secondary">Shipping to</h4>
                  <p className="text-sm font-bold">{address.name}</p>
                  <p className="text-sm text-shopez-secondary">{address.street}, {address.city} {address.zip}</p>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase text-shopez-secondary">Payment</h4>
                  <p className="text-sm font-bold capitalize">{payment.method}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Button variant="ghost" onClick={() => setStep(2)}>Back</Button>
                <Button onClick={handleFinish} className="flex-1" disabled={isLoading}>
                  {isLoading ? 'processing...' : 'Place Order'}
                </Button>
              </div>
            </motion.div>
          )}
        </div>

        <aside className="bg-white p-8 rounded-3xl shopez-border shopez-shadow h-fit space-y-6">
          <h3 className="font-serif font-bold text-xl border-b shopez-border pb-4">Summary</h3>
          <div className="space-y-4">
            {cart.map(item => (
              <div key={item.product.id} className="flex justify-between text-sm">
                <span className="text-shopez-secondary">{item.quantity}x {item.product.name}</span>
                <span className="font-bold">${item.product.price * item.quantity}</span>
              </div>
            ))}
            <div className="pt-4 border-t shopez-border flex justify-between font-bold text-lg">
              <span>Total</span>
              <span className="text-shopez-primary">${total}</span>
            </div>
          </div>
        </aside>
      </div>
    </motion.div>
  );
};
