import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { Order } from '../types';
import { ArrowLeft, Phone, MessageSquare, Clock, CheckCircle, Package, Smile } from 'lucide-react';

const Tracking: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const navigate = useNavigate();

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await api.get(`/orders/${orderId}`);
        setOrder(res.data);
      } catch (err) {
        console.error('Error fetching order status', err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();

    const interval = setInterval(fetchOrder, 3000);
    return () => clearInterval(interval);
  }, [orderId]);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-slate-50">
        <div className="relative w-12 h-12">
          <div className="absolute top-0 left-0 w-full h-full border-4 border-primary/20 rounded-full"></div>
          <div className="absolute top-0 left-0 w-full h-full border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
        <p className="mt-4 text-xs text-slate-500 font-semibold animate-pulse">Loading tracking details...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-slate-50 text-center px-4">
        <h2 className="text-xl font-extrabold text-slate-800">Order not found</h2>
        <p className="text-sm text-slate-400 mt-1 mb-4">We couldn't locate order ID: {orderId}</p>
        <button
          onClick={() => navigate('/')}
          className="bg-primary text-white font-bold px-6 py-2.5 rounded-xl shadow-md"
        >
          Back to Home
        </button>
      </div>
    );
  }

  const getStepStatus = (step: 'PLACED' | 'PREPARING' | 'DELIVERED' | 'CANCELLED') => {
    const statusOrder = ['PLACED', 'PREPARING', 'DELIVERED'];
    const currentIdx = statusOrder.indexOf(order.status);
    const stepIdx = statusOrder.indexOf(step);

    if (currentIdx > stepIdx) return 'completed';
    if (currentIdx === stepIdx) return 'active';
    return 'pending';
  };

  const getStatusBannerText = () => {
    switch (order.status) {
      case 'PLACED':
        return 'Order Placed! 📝 We are waiting for the restaurant to confirm.';
      case 'PREPARING':
        return 'Preparing! 🍳 The chefs are crafting your delicious meal.';
      case 'DELIVERED':
        return 'Delivered! 🎉 Enjoy your meal and bon appétit!';
      case 'CANCELLED':
        return 'Cancelled ❌ Order has been cancelled.';
      default:
        return 'Processing your order...';
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 pb-20 pt-6">

      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/')}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-100 bg-white text-slate-600 shadow-sm hover:bg-slate-50 transition-colors"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 className="text-xl font-extrabold text-slate-800 tracking-tight">Order Tracking</h1>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">ID: #{order.id}</p>
          </div>
        </div>

        <button
          onClick={() => alert('Support connected! Call: +1 234 567 8900')}
          className="bg-slate-50 hover:bg-slate-100 border border-slate-100 text-slate-600 text-xs font-bold px-4 py-2 rounded-xl transition-all"
        >
          Need Help?
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">

        <div className="md:col-span-7 space-y-6">

          <div className="bg-slate-900 text-white rounded-2xl p-5 shadow-lg relative overflow-hidden animate-scale-in">
            <div className="relative z-10">
              <h3 className="font-extrabold text-sm text-secondary uppercase tracking-wider mb-1">Status Update</h3>
              <p className="text-base sm:text-lg font-bold leading-snug">{getStatusBannerText()}</p>
            </div>
            <div className="absolute right-[-10px] bottom-[-20px] text-white/5 font-black text-8xl pointer-events-none uppercase">
              Foodie
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200/60 rounded-3xl p-4 shadow-inner relative h-72 overflow-hidden flex flex-col justify-between">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:24px_24px] opacity-40"></div>

            <svg className="absolute inset-0 w-full h-full p-6 z-10" viewBox="0 0 400 200" fill="none">
              <path
                d="M 50 150 Q 150 180 200 100 T 350 50"
                stroke="#FF5C00"
                strokeWidth="4"
                strokeDasharray="6 4"
                strokeLinecap="round"
                className="opacity-20"
              />

              {order.status === 'PREPARING' && (
                <path
                  d="M 50 150 Q 150 180 200 100 T 350 50"
                  stroke="#FF5C00"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray="400"
                  strokeDashoffset="400"
                  className="animate-[dash_10s_linear_infinite]"
                />
              )}

              <circle cx="50" cy="150" r="10" fill="#1E293B" className="shadow-md" />
              <circle cx="50" cy="150" r="4" fill="#FFFFFF" />
              <text x="50" y="132" textAnchor="middle" fill="#475569" className="text-[10px] font-bold">Restaurant</text>

              <circle cx="350" cy="50" r="10" fill="#FF5C00" className="shadow-lg animate-pulse" />
              <circle cx="350" cy="50" r="4" fill="#FFFFFF" />
              <text x="350" y="32" textAnchor="middle" fill="#475569" className="text-[10px] font-bold">Home</text>

              {order.status === 'PREPARING' && (
                <g className="animate-[move_10s_ease-in-out_infinite]">
                  <circle cx="200" cy="100" r="14" fill="#FF5C00" className="shadow-lg border-2 border-white" />
                  <text x="200" y="104" textAnchor="middle" fill="#FFFFFF" className="text-[11px] font-black">🏍️</text>
                </g>
              )}
            </svg>

            <div className="relative z-20 flex justify-between items-center w-full">
              <span className="bg-slate-800 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
                Live Status Map
              </span>
              <span className="bg-white border border-slate-200 text-slate-600 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
                Route Track
              </span>
            </div>

            <div className="relative z-20 bg-white/95 border border-slate-100 rounded-xl p-3 shadow-md flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold">
                  📍
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Delivery Address</p>
                  <p className="text-xs font-bold text-slate-700 max-w-[200px] truncate">{order.address}</p>
                </div>
              </div>
            </div>

          </div>

        </div>

        <div className="md:col-span-5 space-y-6">

          {order.driver && order.status !== 'PLACED' && order.status !== 'DELIVERED' && order.status !== 'CANCELLED' && (
            <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-md space-y-4">
              <div className="flex items-center justify-between pb-3.5 border-b border-slate-50">
                <div className="flex items-center gap-3">
                  <img
                    src={order.driver.avatarUrl}
                    alt={order.driver.name}
                    className="h-12 w-12 rounded-xl object-cover ring-2 ring-primary/10"
                  />
                  <div>
                    <h4 className="font-extrabold text-slate-800 text-sm">{order.driver.name}</h4>
                    <p className="text-[10px] text-slate-400 font-semibold">Your Delivery Partner</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <a
                    href={`tel:${order.driver.phone}`}
                    className="h-9 w-9 bg-slate-50 hover:bg-slate-100 border border-slate-100 rounded-xl flex items-center justify-center text-slate-600 transition-colors"
                  >
                    <Phone size={16} />
                  </a>
                  <button
                    onClick={() => alert(`Chat opened with ${order.driver?.name}!`)}
                    className="h-9 w-9 bg-slate-50 hover:bg-slate-100 border border-slate-100 rounded-xl flex items-center justify-center text-slate-600 transition-colors"
                  >
                    <MessageSquare size={16} />
                  </button>
                </div>
              </div>

              <div className="flex justify-between items-center text-xs">
                <div>
                  <p className="text-slate-400 font-semibold">Estimated Delivery</p>
                  <p className="text-lg font-black text-slate-800 flex items-center gap-1 mt-0.5">
                    <Clock size={16} className="text-primary" />
                    {order.status === 'DELIVERED' ? 'Completed' : '20-25 min'}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-slate-400 font-semibold">Driver Rating</p>
                  <p className="text-sm font-extrabold text-slate-800 mt-1">⭐️ {order.driver.rating}</p>
                </div>
              </div>
            </div>
          )}

          <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-md">
            <h3 className="font-extrabold text-slate-800 text-sm mb-4 border-b border-slate-50 pb-2">Timeline</h3>

            <div className="space-y-6 relative before:absolute before:left-3.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100">

              <div className="flex gap-4 relative">
                <div className={`h-7 w-7 rounded-full flex items-center justify-center z-10 shadow-sm shrink-0 ${getStepStatus('PLACED') === 'completed' || getStepStatus('PLACED') === 'active'
                    ? 'bg-primary text-white'
                    : 'bg-white border border-slate-200 text-slate-400'
                  }`}>
                  <CheckCircle size={15} />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-800 text-xs sm:text-sm">Order Placed</h4>
                  <p className="text-[10px] text-slate-400 font-medium">We received your request</p>
                </div>
              </div>

              <div className="flex gap-4 relative">
                <div className={`h-7 w-7 rounded-full flex items-center justify-center z-10 shadow-sm shrink-0 ${getStepStatus('PREPARING') === 'completed'
                    ? 'bg-primary text-white'
                    : getStepStatus('PREPARING') === 'active'
                      ? 'bg-amber-500 text-white'
                      : 'bg-white border border-slate-200 text-slate-400'
                  }`}>
                  <Package size={15} />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-800 text-xs sm:text-sm">Preparing Food</h4>
                  <p className="text-[10px] text-slate-400 font-medium">Kitchen is prepping your items</p>
                </div>
              </div>

              <div className="flex gap-4 relative">
                <div className={`h-7 w-7 rounded-full flex items-center justify-center z-10 shadow-sm shrink-0 ${getStepStatus('DELIVERED') === 'completed' || getStepStatus('DELIVERED') === 'active'
                    ? 'bg-emerald-500 text-white'
                    : 'bg-white border border-slate-200 text-slate-400'
                  }`}>
                  <Smile size={15} />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-800 text-xs sm:text-sm">Delivered</h4>
                  <p className="text-[10px] text-slate-400 font-medium">Order completed. Enjoy!</p>
                </div>
              </div>

            </div>
          </div>

          <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-md">
            <h3 className="font-extrabold text-slate-800 text-sm mb-3.5 border-b border-slate-50 pb-2">Order Items</h3>
            <div className="space-y-3 max-h-48 overflow-y-auto pr-1">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-bold text-primary">{item.quantity}x</span>
                    <span className="font-semibold text-slate-700 truncate max-w-[150px]">{item.name}</span>
                    {item.size && (
                      <span className="text-[9px] bg-slate-100 text-slate-400 px-1 rounded font-bold uppercase">{item.size}</span>
                    )}
                  </div>
                  <span className="font-black text-slate-800">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-50 pt-3.5 mt-3.5 space-y-2 text-xs font-semibold text-slate-500">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${order.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery</span>
                <span>{order.deliveryFee === 0 ? 'Free' : `$${order.deliveryFee.toFixed(2)}`}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-primary">
                  <span>Discount</span>
                  <span>-${order.discount.toFixed(2)}</span>
                </div>
              )}
              <div className="h-px bg-slate-50 my-1"></div>
              <div className="flex justify-between text-sm font-black text-slate-800">
                <span>Total Paid</span>
                <span className="text-primary">${order.total.toFixed(2)}</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      <style>{`
        @keyframes dash {
          to {
            stroke-dashoffset: 0;
          }
        }
        @keyframes move {
          0% { transform: translate(-80px, 35px); }
          50% { transform: translate(0px, 0px); }
          100% { transform: translate(80px, -35px); }
        }
      `}</style>

    </div>
  );
};

export default Tracking;
