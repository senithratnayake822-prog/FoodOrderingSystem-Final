import React, { createContext, useContext, useState, useEffect } from 'react';
import { FoodItem, PromoCode } from '../types';
import api from '../services/api';

export interface CartItem {
  id: string; 
  foodItem: FoodItem;
  quantity: number;
  selectedSize?: { name: string; price: number };
  selectedExtras: { name: string; price: number }[];
  unitPrice: number;
  totalPrice: number;
}

interface CartContextType {
  cartItems: CartItem[];
  appliedPromo: PromoCode | null;
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  itemCount: number;
  addToCart: (foodItem: FoodItem, quantity: number, sizeName?: string, extraNames?: string[]) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  applyPromoCode: (code: string) => Promise<string | null>;
  removePromoCode: () => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [appliedPromo, setAppliedPromo] = useState<PromoCode | null>(null);

  useEffect(() => {
    const savedCart = localStorage.getItem('foodie_cart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (err) {
        console.error('Failed to parse saved cart', err);
      }
    }
  }, []);

  const saveCart = (items: CartItem[]) => {
    setCartItems(items);
    localStorage.setItem('foodie_cart', JSON.stringify(items));
  };

  const addToCart = (
    foodItem: FoodItem, 
    quantity: number, 
    sizeName?: string, 
    extraNames: string[] = []
  ) => {
    let unitPrice = foodItem.price;
    let selectedSizeObj: { name: string; price: number } | undefined;
    
    if (sizeName && foodItem.sizes) {
      selectedSizeObj = foodItem.sizes.find(s => s.name === sizeName);
      if (selectedSizeObj) {
        unitPrice = selectedSizeObj.price;
      }
    }

    const selectedExtrasObj: { name: string; price: number }[] = [];
    if (extraNames.length > 0 && foodItem.extras) {
      extraNames.forEach(name => {
        const ext = foodItem.extras?.find(e => e.name === name);
        if (ext) {
          selectedExtrasObj.push(ext);
          unitPrice += ext.price;
        }
      });
    }

    if (foodItem.isHotDeal && foodItem.discountPercentage) {
      unitPrice = unitPrice * (1 - foodItem.discountPercentage / 100);
    }

    const sortedExtrasKey = [...extraNames].sort().join(',');
    const cartItemId = `${foodItem.id}-${sizeName || 'default'}-${sortedExtrasKey}`;

    const existingIndex = cartItems.findIndex(item => item.id === cartItemId);
    const updatedCart = [...cartItems];

    if (existingIndex !== -1) {
      const newQty = updatedCart[existingIndex].quantity + quantity;
      updatedCart[existingIndex] = {
        ...updatedCart[existingIndex],
        quantity: newQty,
        totalPrice: parseFloat((unitPrice * newQty).toFixed(2))
      };
    } else {
      updatedCart.push({
        id: cartItemId,
        foodItem,
        quantity,
        selectedSize: selectedSizeObj,
        selectedExtras: selectedExtrasObj,
        unitPrice: parseFloat(unitPrice.toFixed(2)),
        totalPrice: parseFloat((unitPrice * quantity).toFixed(2))
      });
    }

    saveCart(updatedCart);
  };

  const removeFromCart = (cartItemId: string) => {
    const updated = cartItems.filter(item => item.id !== cartItemId);
    saveCart(updated);
  };

  const updateQuantity = (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    const updated = cartItems.map(item => {
      if (item.id === cartItemId) {
        return {
          ...item,
          quantity,
          totalPrice: parseFloat((item.unitPrice * quantity).toFixed(2))
        };
      }
      return item;
    });
    saveCart(updated);
  };

  const applyPromoCode = async (code: string): Promise<string | null> => {
    try {
      const res = await api.get('/promos');
      const promos: PromoCode[] = res.data;
      const found = promos.find(p => p.code.toUpperCase() === code.toUpperCase());

      if (!found) {
        return 'Invalid coupon code';
      }

      if (subtotal < found.minOrderAmount) {
        return `Minimum order amount of $${found.minOrderAmount} required for this coupon`;
      }

      setAppliedPromo(found);
      return null;
    } catch {
      return 'Failed to validate coupon code';
    }
  };

  const removePromoCode = () => {
    setAppliedPromo(null);
  };

  const clearCart = () => {
    saveCart([]);
    setAppliedPromo(null);
  };

  const subtotal = parseFloat(cartItems.reduce((acc, item) => acc + item.totalPrice, 0).toFixed(2));
  
  const baseDeliveryFee = cartItems.length > 0 
    ? Math.max(...cartItems.map(item => {

      const restId = item.foodItem.restaurantId;
        if (restId === 'rest-pizza-palace' || restId === 'rest-sushi-house' || restId === 'rest-dessert-hub') {
          return 0;
        }
        if (restId === 'rest-green-bowl') return 1.49;
        return 1.99;
      }))
    : 0;

  const deliveryFee = subtotal > 15 || appliedPromo?.code === 'FREEDEL' ? 0 : baseDeliveryFee;

  let discount = 0;
  if (appliedPromo && appliedPromo.code !== 'FREEDEL') {
    discount = parseFloat((subtotal * (appliedPromo.discountPercentage / 100)).toFixed(2));
  }

  const total = parseFloat((subtotal + deliveryFee - discount).toFixed(2));
  const itemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    if (appliedPromo && subtotal < appliedPromo.minOrderAmount) {
      setAppliedPromo(null);
    }
  }, [subtotal, appliedPromo]);

  return (
    <CartContext.Provider value={{
      cartItems,
      appliedPromo,
      subtotal,
      deliveryFee,
      discount,
      total,
      itemCount,
      addToCart,
      removeFromCart,
      updateQuantity,
      applyPromoCode,
      removePromoCode,
      clearCart
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
