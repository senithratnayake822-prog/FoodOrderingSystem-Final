import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { Trash2, Plus, Minus, ArrowLeft, Percent, CheckCircle, Ticket, AlertCircle } from 'lucide-react';

const Cart: React.FC = () => {
  const { 
    cartItems, 
    appliedPromo, 
    subtotal, 
    deliveryFee, 
    discount, 
    total, 
    updateQuantity, 
    removeFromCart, 
    applyPromoCode, 
    removePromoCode,
    clearCart
  } = useCart();

  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  const [checkingOut, setCheckingOut] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'CASH' | 'CARD' | null>(null);
  const [cardDetails, setCardDetails] = useState({ type: 'VISA', number: '', exp: '', cvv: '' });

  const handleCheckout = async () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: { pathname: '/cart' } } });
      return;
    }

    if (cartItems.length === 0) return;
    setCheckingOut(true);

    try {
      const itemsPayload = cartItems.map(item => ({
        foodItemId: item.foodItem.id,
        name: item.foodItem.name,
        price: item.unitPrice,
        quantity: item.quantity,
        size: item.selectedSize?.name,
        extras: item.selectedExtras.map(e => e.name),
        image: item.foodItem.image
      }));

      const payload: any = {
        items: itemsPayload,
        subtotal,
        deliveryFee,
        discount,
        total,
        paymentMethod,
        paymentStatus: paymentMethod === 'CARD' ? 'PAID' : 'PENDING'
      };

      if (paymentMethod === 'CARD') {
        payload.cardDetails = cardDetails;
      }

      const res = await api.post('/orders', payload);

      const newOrder = res.data;
      clearCart();
      navigate(`/tracking/${newOrder.id}`);
    } catch (err) {
      console.error('Checkout failed', err);
      alert('Failed to place order. Please try again.');
    } finally {
      setCheckingOut(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 pb-20 pt-6">
      
      <div className="flex items-center gap-4 mb-6">
        <button 
          onClick={() => navigate(-1)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-100 bg-white text-slate-600 shadow-sm hover:bg-slate-50 transition-colors"
        >
          <ArrowLeft size={18} />
        </button>
        <h1 className="text-xl sm:text-2xl font-extrabold text-slate-800 tracking-tight">My Cart</h1>
      </div>

      {cartItems.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <div className="lg:col-span-8 space-y-4">
            {cartItems.map((item) => (
              <div 
                key={item.id}
                className="flex items-center p-3 sm:p-4 border border-slate-100 bg-white rounded-2xl gap-3 sm:gap-4 shadow-sm"
              >
                <img 
                  src={item.foodItem.image} 
                  alt={item.foodItem.name} 
                  className="h-16 w-16 sm:h-20 sm:w-20 rounded-xl object-cover shrink-0"
                />

                <div className="flex-1 min-w-0">
                  <h3 className="font-extrabold text-slate-800 text-xs sm:text-sm truncate">{item.foodItem.name}</h3>
                  
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {item.selectedSize && (
                      <span className="text-[10px] bg-slate-50 text-slate-500 border border-slate-100 rounded px-1.5 py-0.5 font-bold">
                        {item.selectedSize.name}
                      </span>
                    )}
                    {item.selectedExtras.map(ext => (
                      <span key={ext.name} className="text-[9px] bg-primary/5 text-primary border border-primary/10 rounded px-1.5 py-0.5 font-semibold">
                        +{ext.name}
                      </span>
                    ))}
                  </div>

                  <span className="text-xs sm:text-sm font-black text-slate-800 block mt-2">
                    ${item.unitPrice.toFixed(2)}
                  </span>
                </div>

                <div className="flex flex-col items-end gap-3 justify-between shrink-0">
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-slate-400 hover:text-red-500 transition-colors p-1"
                  >
                    <Trash2 size={15} />
                  </button>

                  <div className="flex items-center bg-slate-50 border border-slate-100 rounded-xl px-2 py-0.5 shadow-inner">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-1 hover:bg-white hover:shadow-sm text-slate-500 rounded-lg transition-all"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="w-6 text-center text-xs font-black text-slate-800">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-1 hover:bg-white hover:shadow-sm text-slate-500 rounded-lg transition-all"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                </div>
              </div>
            ))}

          </div>

          <div className="lg:col-span-4 space-y-6">

            <div className="bg-white border border-slate-100 rounded-2xl p-4 sm:p-5 shadow-sm space-y-3.5">
              <h3 className="font-extrabold text-slate-800 text-sm pb-2 border-b border-slate-50">Summary</h3>
              
              <div className="flex justify-between text-xs font-semibold text-slate-500">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-xs font-semibold text-slate-500">
                <span>Delivery Fee</span>
                <span>{deliveryFee === 0 ? 'Free' : `$${deliveryFee.toFixed(2)}`}</span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-xs font-bold text-primary">
                  <span>Discount</span>
                  <span>-${discount.toFixed(2)}</span>
                </div>
              )}

              <div className="h-px bg-slate-50 my-1"></div>

              <div className="flex justify-between text-sm sm:text-base font-black text-slate-800">
                <span>Total</span>
                <span className="text-primary">${total.toFixed(2)}</span>
              </div>

              {isAuthenticated && user?.address && (
                <div className="text-[10px] text-slate-400 font-semibold border-t border-slate-50 pt-2 text-center truncate">
                  Shipping to: {user.address}
                </div>
              )}

              <button
                onClick={() => {
                  if (!isAuthenticated) {
                    navigate('/login', { state: { from: { pathname: '/cart' } } });
                    return;
                  }
                  setShowPayment(true);
                }}
                disabled={checkingOut}
                className="w-full bg-primary hover:bg-primary-dark text-white font-extrabold text-sm py-3.5 rounded-xl shadow-lg shadow-primary/25 hover:shadow-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50 focus:outline-none"
              >
                Proceed to Payment
              </button>
            </div>
            
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 shadow-sm text-center">
              <h4 className="font-extrabold text-slate-700 text-sm mb-2">Need Help?</h4>
              <p className="text-xs text-slate-500 font-medium">Contact our support team.</p>
              <div className="mt-3 space-y-1.5 text-xs text-slate-600 font-bold">
                <p>Email: <a href="mailto:xxx@gmail.com" className="text-primary hover:underline">xxx@gmail.com</a></p>
                <p>Restaurant Phone: 1234567890</p>
                <p>Address: 90, xxx, zzz, ccc</p>
              </div>
            </div>
          </div>

        </div>
      ) : (
        <div className="text-center py-16 bg-white border border-slate-100 rounded-3xl shadow-sm max-w-md mx-auto">
          <p className="text-slate-400 font-semibold mb-4">Your cart is empty</p>
          <Link 
            to="/" 
            className="inline-block bg-primary hover:bg-primary-dark text-white font-bold px-6 py-2.5 rounded-xl shadow-md transition-all text-sm"
          >
            Find food to order
          </Link>
        </div>
      )}

      {showPayment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl animate-scale-in">
            <h3 className="text-lg font-extrabold text-slate-800 mb-4">Select Payment Method</h3>
            
            <div className="grid grid-cols-2 gap-3 mb-4">
              <button
                onClick={() => setPaymentMethod('CASH')}
                className={`py-3 rounded-xl border-2 font-bold text-sm transition-all ${paymentMethod === 'CASH' ? 'border-primary bg-primary/5 text-primary' : 'border-slate-100 text-slate-600 hover:border-slate-200'}`}
              >
                Cash on Delivery
              </button>
              <button
                onClick={() => setPaymentMethod('CARD')}
                className={`py-3 rounded-xl border-2 font-bold text-sm transition-all ${paymentMethod === 'CARD' ? 'border-primary bg-primary/5 text-primary' : 'border-slate-100 text-slate-600 hover:border-slate-200'}`}
              >
                Card Payment
              </button>
            </div>

            {paymentMethod === 'CARD' && (
              <div className="space-y-3 mb-4">
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Card Type</label>
                  <select 
                    value={cardDetails.type}
                    onChange={(e) => setCardDetails({...cardDetails, type: e.target.value})}
                    className="w-full mt-1 border border-slate-200 rounded-lg p-2 text-sm focus:ring-1 focus:ring-primary outline-none"
                  >
                    <option value="VISA">Visa</option>
                    <option value="MASTERCARD">Mastercard</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Card Number</label>
                  <input 
                    type="text" placeholder="XXXX XXXX XXXX XXXX" 
                    value={cardDetails.number}
                    onChange={(e) => setCardDetails({...cardDetails, number: e.target.value})}
                    className="w-full mt-1 border border-slate-200 rounded-lg p-2 text-sm focus:ring-1 focus:ring-primary outline-none"
                  />
                </div>
                <div className="flex gap-3">
                  <div className="flex-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Expiry (MM/YY)</label>
                    <input 
                      type="text" placeholder="MM/YY" 
                      value={cardDetails.exp}
                      onChange={(e) => setCardDetails({...cardDetails, exp: e.target.value})}
                      className="w-full mt-1 border border-slate-200 rounded-lg p-2 text-sm focus:ring-1 focus:ring-primary outline-none"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">CVV</label>
                    <input 
                      type="password" placeholder="XXX" 
                      value={cardDetails.cvv}
                      onChange={(e) => setCardDetails({...cardDetails, cvv: e.target.value})}
                      className="w-full mt-1 border border-slate-200 rounded-lg p-2 text-sm focus:ring-1 focus:ring-primary outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowPayment(false)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-sm transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleCheckout}
                disabled={!paymentMethod || checkingOut || (paymentMethod === 'CARD' && (!cardDetails.number || !cardDetails.exp || !cardDetails.cvv))}
                className="flex-1 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white font-bold text-sm transition-colors disabled:opacity-50"
              >
                {checkingOut ? 'Processing...' : 'Confirm Order'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Cart;
