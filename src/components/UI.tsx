import React from 'react';
import { motion } from 'motion/react';
import { X, Loader2 } from 'lucide-react';

export const Loader = () => (
  <div className="flex items-center justify-center p-12">
    <Loader2 className="animate-spin text-shopez-primary" size={40} />
  </div>
);

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  key?: string;
}

export const Modal = ({ isOpen, onClose, title, children }: ModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
      />
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="relative bg-white rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl"
      >
        <div className="flex items-center justify-between p-6 border-b shopez-border">
          <h3 className="text-xl font-serif font-bold">{title}</h3>
          <button onClick={onClose} className="p-2 hover:bg-shopez-bg rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>
        <div className="p-6 max-h-[80vh] overflow-y-auto">
          {children}
        </div>
      </motion.div>
    </div>
  );
};

export const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  className = '', 
  disabled = false,
  type = 'button'
}: { 
  children: React.ReactNode; 
  onClick?: () => void; 
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'success' | 'accent'; 
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit';
}) => {
  const variants = {
    primary: 'bg-shopez-primary text-white hover:bg-shopez-primary/90',
    secondary: 'bg-shopez-secondary text-white hover:bg-shopez-secondary/90',
    danger: 'bg-shopez-danger text-white hover:bg-shopez-danger/90',
    success: 'bg-shopez-success text-white hover:bg-shopez-success/90',
    accent: 'bg-shopez-accent text-shopez-text hover:bg-shopez-accent/90',
    ghost: 'bg-transparent text-shopez-secondary hover:bg-shopez-bg'
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`pill-button ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};
