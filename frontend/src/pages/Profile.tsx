import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { Order } from '../types';
import { 
  User as UserIcon, 
  MapPin, 
  CreditCard, 
  ClipboardList, 
  Settings, 
  Edit3, 
  CheckCircle2, 
  Phone, 
  Mail,
  ChevronRight,
  TrendingUp,
  AlertCircle
} from 'lucide-react';

const Profile: React.FC = () => {
  const { user, updateProfile, logout } = useAuth();
  const navigate = useNavigate();

  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [address, setAddress] = useState(user?.address || '');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await api.get('/orders/my-orders');
        setOrders(res.data);
      } catch (err) {
        console.error('Error fetching user orders', err);
      } finally {
        setLoadingOrders(false);
      }
    };
    if (user) {
      fetchOrders();
    }
  }, [user]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    try {
      await updateProfile({ name, phone, address });
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setEditing(false);
      }, 1500);
    } catch (err: any) {
      setError(err.message || 'Update failed');
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'PLACED':
        return <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-[10px] font-bold uppercase">Placed</span>;
      case 'PREPARING':
        return <span className="bg-amber-100 text-amber-700 px-2 py-0.5 rounded text-[10px] font-bold uppercase">Preparing</span>;
      case 'DELIVERED':
        return <span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded text-[10px] font-bold uppercase">Delivered</span>;
      case 'CANCELLED':
        return <span className="bg-red-100 text-red-700 px-2 py-0.5 rounded text-[10px] font-bold uppercase">Cancelled</span>;
      default:
        return <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-[10px] font-bold uppercase">{status}</span>;
    }
  };

  const handleCancelOrder = async (ord: any) => {

    if (ord.paymentMethod === 'CASH' && ord.status === 'PREPARING') {
      alert("Food has been already made, can't be cancelled.");
      return;
    }
    
    try {
      await api.patch(`/orders/${ord.id}/status`, { status: 'CANCELLED' });
      setOrders(orders.map(o => o.id === ord.id ? { ...o, status: 'CANCELLED' } : o));
    } catch (err) {
      alert("Failed to cancel order");
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 pb-20 pt-6 animate-scale-in">
      
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl sm:text-2xl font-extrabold text-slate-800 tracking-tight">Profile</h1>
      </div>

      {user ? (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          <div className="md:col-span-5 space-y-6">
            
            <div className="bg-white border border-slate-100 rounded-3xl p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3.5">
                  <div>
                    <h3 className="font-extrabold text-slate-800 text-base">{user.name}</h3>
                    <p className="text-[10px] text-slate-400 font-semibold">{user.phone || 'No phone set'}</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-50 pt-3 flex justify-between text-xs font-semibold text-slate-400">
                <span>Account Role: <strong className="text-primary uppercase font-bold text-[10px]">{user.role}</strong></span>
                <span>ID: #{user.id.substring(0, 8)}</span>
              </div>
            </div>

            {editing ? (
              <form onSubmit={handleUpdate} className="bg-white border border-slate-100 rounded-3xl p-5 shadow-sm space-y-4">
                <h3 className="font-bold text-slate-800 text-sm border-b border-slate-50 pb-2">Edit Profile Info</h3>
                
                {error && (
                  <div className="flex items-start gap-1 bg-red-50 border border-red-100 text-red-600 rounded-xl p-2.5 text-xs">
                    <AlertCircle size={14} className="shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                {success && (
                  <div className="flex items-center gap-1 bg-emerald-50 border border-emerald-100 text-emerald-600 rounded-xl p-2.5 text-xs animate-fade-in-up">
                    <CheckCircle2 size={14} />
                    <span>Profile updated successfully!</span>
                  </div>
                )}

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block text-slate-500 font-bold mb-1">Full Name</label>
                    <input 
                      type="text" 
                      value={name} 
                      onChange={e => setName(e.target.value)}
                      className="w-full border border-slate-200 rounded-xl px-3 py-2.5 focus:ring-1 focus:ring-primary focus:border-primary text-slate-700 bg-slate-50/50"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-500 font-bold mb-1">Phone Number</label>
                    <input 
                      type="tel" 
                      value={phone} 
                      onChange={e => setPhone(e.target.value)}
                      className="w-full border border-slate-200 rounded-xl px-3 py-2.5 focus:ring-1 focus:ring-primary focus:border-primary text-slate-700 bg-slate-50/50"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-500 font-bold mb-1">Delivery Address</label>
                    <textarea 
                      value={address} 
                      onChange={e => setAddress(e.target.value)}
                      rows={2}
                      className="w-full border border-slate-200 rounded-xl px-3 py-2 focus:ring-1 focus:ring-primary focus:border-primary text-slate-700 bg-slate-50/50 resize-none"
                    />
                  </div>
                </div>

                <div className="flex gap-2.5">
                  <button 
                    type="button" 
                    onClick={() => setEditing(false)}
                    className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-xs py-2 rounded-xl"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 bg-primary hover:bg-primary-dark text-white font-bold text-xs py-2 rounded-xl shadow-md"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            ) : (
              <div className="bg-white border border-slate-100 rounded-3xl p-5 shadow-sm divide-y divide-slate-50">
                <div 
                  onClick={() => {
                    setEditing(true);
                    setTimeout(() => {
                      const el = document.getElementsByTagName('textarea')[0];
                      if (el) el.focus();
                    }, 100);
                  }}
                  className="flex items-center justify-between py-3 cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <MapPin className="text-primary" size={18} />
                    <div>
                      <p className="text-xs font-extrabold text-slate-700 group-hover:text-primary transition-colors">Saved Addresses</p>
                      <p className="text-[10px] text-slate-400 font-medium">Manage your delivery locations</p>
                    </div>
                  </div>
                  <ChevronRight size={15} className="text-slate-400" />
                </div>

                <div 
                  onClick={() => alert('Payment Cards manager opened!')}
                  className="flex items-center justify-between py-3 cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <CreditCard className="text-primary" size={18} />
                    <div>
                      <p className="text-xs font-extrabold text-slate-700 group-hover:text-primary transition-colors">Payment Methods</p>
                      <p className="text-[10px] text-slate-400 font-medium">Saved cards and wallet connections</p>
                    </div>
                  </div>
                  <ChevronRight size={15} className="text-slate-400" />
                </div>

                <div 
                  onClick={() => {
                    const el = document.getElementById('orders-history');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="flex items-center justify-between py-3 cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <ClipboardList className="text-primary" size={18} />
                    <div>
                      <p className="text-xs font-extrabold text-slate-700 group-hover:text-primary transition-colors">My Orders</p>
                      <p className="text-[10px] text-slate-400 font-medium">View full ordering history</p>
                    </div>
                  </div>
                  <ChevronRight size={15} className="text-slate-400" />
                </div>
              </div>
            )}

            <button
              onClick={() => { logout(); navigate('/login'); }}
              className="w-full bg-red-50 hover:bg-red-100 border border-red-100 text-red-600 font-bold py-3 rounded-2xl transition-all text-xs"
            >
              Log Out of Account
            </button>
          </div>

          <div id="orders-history" className="md:col-span-7 space-y-4 scroll-mt-20">
            <h3 className="font-extrabold text-slate-800 text-base flex items-center gap-2">
              <ClipboardList size={18} className="text-primary" /> Order History
            </h3>

            {loadingOrders ? (
              <div className="space-y-3">
                {[1, 2].map(n => (
                  <div key={n} className="h-28 bg-slate-100 rounded-2xl animate-pulse"></div>
                ))}
              </div>
            ) : orders.length > 0 ? (
              <div className="space-y-4">
                {orders.map((ord) => (
                  <div 
                    key={ord.id}
                    className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm space-y-3 hover:border-slate-200 transition-all"
                  >
                    <div className="flex justify-between items-start border-b border-slate-50 pb-2">
                      <div>
                        <p className="text-[10px] text-slate-400 font-bold uppercase">Order ID</p>
                        <p className="text-xs font-black text-slate-700">#{ord.id}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] text-slate-400 font-semibold mb-0.5">
                          {new Date(ord.createdAt).toLocaleDateString(undefined, {
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>
                        {getStatusBadge(ord.status)}
                      </div>
                    </div>

                    <div className="space-y-1.5 max-h-24 overflow-y-auto">
                      {ord.items.map((it, idx) => (
                        <div key={idx} className="flex justify-between text-xs text-slate-500 font-medium">
                          <span>{it.quantity}x {it.name}</span>
                          <span>${(it.price * it.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>

                    <div className="border-t border-slate-50 pt-2 flex justify-between items-center">
                      <div>
                        <span className="text-[10px] text-slate-400 font-semibold uppercase">Total Paid</span>
                        <p className="text-sm font-black text-primary leading-none">${ord.total.toFixed(2)}</p>
                      </div>
                      
                      {ord.status !== 'DELIVERED' && ord.status !== 'CANCELLED' ? (
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleCancelOrder(ord)}
                            className="bg-red-50 text-red-600 text-[10px] font-black uppercase px-3 py-1.5 rounded-lg shadow-sm hover:shadow-md hover:bg-red-100 transition-all focus:outline-none border border-red-100"
                          >
                            Cancel Order
                          </button>
                          <Link
                            to={`/tracking/${ord.id}`}
                            className="bg-primary text-white text-[10px] font-black uppercase px-3 py-1.5 rounded-lg shadow-sm shadow-primary/25 hover:shadow-md hover:bg-primary-dark transition-all focus:outline-none"
                          >
                            Track Live
                          </Link>
                        </div>
                      ) : (
                        <button
                          onClick={() => alert('Order archived! Reordering feature coming soon.')}
                          className="bg-slate-100 hover:bg-slate-200 text-slate-600 text-[10px] font-bold px-3 py-1.5 rounded-lg transition-colors focus:outline-none"
                        >
                          Reorder
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-white border border-slate-100 rounded-3xl shadow-sm">
                <p className="text-slate-400 text-sm font-medium">You haven't placed any orders yet</p>
                <Link to="/" className="text-xs text-primary font-bold hover:underline mt-1 inline-block">
                  Order your first meal!
                </Link>
              </div>
            )}
          </div>

        </div>
      ) : (
        <div className="text-center py-16 bg-white border border-slate-100 rounded-3xl shadow-sm max-w-md mx-auto">
          <p className="text-slate-400 font-semibold mb-4">Please log in to view your profile</p>
          <Link 
            to="/login" 
            className="inline-block bg-primary text-white font-bold px-6 py-2 rounded-xl shadow-md"
          >
            Log In
          </Link>
        </div>
      )}

    </div>
  );
};

export default Profile;
