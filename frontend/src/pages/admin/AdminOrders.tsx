import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Order } from '../../types';
import { LayoutDashboard, ClipboardList, Package, Clock, Truck, CheckCircle2, RefreshCcw, ChevronDown, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

const STATUS_OPTIONS: any[] = ['PLACED', 'PREPARING', 'DELIVERED', 'CANCELLED'];

const STATUS_CONFIG: Record<string, { label: string; icon: React.ReactNode; badge: string; next?: string }> = {
  PLACED:      { label: 'Placed',      icon: <Package size={14} />,      badge: 'bg-slate-100 text-slate-600',     next: 'PREPARING'  },
  PREPARING:   { label: 'Preparing',   icon: <Clock size={14} />,         badge: 'bg-amber-100 text-amber-700',     next: 'DELIVERED' },
  DELIVERED:   { label: 'Delivered',   icon: <CheckCircle2 size={14} />,  badge: 'bg-emerald-100 text-emerald-700', next: undefined     },
  CANCELLED:   { label: 'Cancelled',   icon: <CheckCircle2 size={14} />,  badge: 'bg-red-100 text-red-700',         next: undefined     },
};

const AdminOrders: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await api.get('/orders');
      setOrders(res.data);
    } catch (err) {
      console.error('Failed to fetch orders', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleAdvanceStatus = async (order: any) => {
    const config = STATUS_CONFIG[order.status];
    if (!config || !config.next) return;
    setUpdating(String(order.id));
    try {
      await api.patch(`/orders/${order.id}/status`, { status: config.next });
      await fetchOrders();
    } catch (err) {
      console.error('Failed to update order status', err);
    } finally {
      setUpdating(null);
    }
  };

  const handleSetStatus = async (orderId: string | number, status: string) => {
    setUpdating(String(orderId));
    try {
      await api.patch(`/orders/${orderId}/status`, { status });
      await fetchOrders();
    } catch (err) {
      console.error('Failed to set order status', err);
    } finally {
      setUpdating(null);
    }
  };

  const filtered = orders.filter(o => {
    const matchSearch = String(o.id).toLowerCase().includes(searchQuery.toLowerCase()) ||
      (o.address && o.address.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchStatus = filterStatus === 'all' || o.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const activeCount = orders.filter(o => o.status !== 'DELIVERED' && o.status !== 'CANCELLED').length;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 pt-6">

      <div className="flex items-center gap-2 text-xs text-slate-400 font-semibold mb-6">
        <Link to="/admin/dashboard" className="flex items-center gap-1 hover:text-primary transition-colors">
          <LayoutDashboard size={13} /> Dashboard
        </Link>
        <span>/</span>
        <span className="text-slate-700 flex items-center gap-1">
          <ClipboardList size={13} /> Orders
        </span>
      </div>


      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight flex items-center gap-2">
            Orders
            {activeCount > 0 && (
              <span className="ml-1 bg-red-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full animate-pulse">
                {activeCount} active
              </span>
            )}
          </h1>
          <p className="text-sm text-slate-500 font-medium mt-0.5">
            Advance order statuses to trigger real-time updates on customer tracking screens
          </p>
        </div>
        <button
          onClick={fetchOrders}
          className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold px-4 py-2.5 rounded-xl transition-all"
        >
          <RefreshCcw size={14} className={loading ? 'animate-spin' : ''} /> Refresh
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search by order ID or address..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white"
          />
        </div>
        <select
          value={filterStatus}
          onChange={e => setFilterStatus(e.target.value as any)}
          className="border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white text-slate-700 font-semibold"
        >
          <option value="all">All Statuses</option>
          {STATUS_OPTIONS.map(s => (
            <option key={s} value={s}>{STATUS_CONFIG[s].label}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        {STATUS_OPTIONS.map(status => {
          const count = orders.filter(o => o.status === status).length;
          const cfg = STATUS_CONFIG[status];
          return (
            <button
              key={status}
              onClick={() => setFilterStatus(filterStatus === status ? 'all' : status)}
              className={`flex items-center gap-3 p-3 rounded-2xl border transition-all text-left ${
                filterStatus === status
                  ? 'border-primary/30 bg-primary/5 shadow-sm'
                  : 'bg-white border-slate-100 hover:border-slate-200'
              }`}
            >
              <span className={`h-8 w-8 rounded-xl flex items-center justify-center text-xs font-black ${cfg.badge}`}>
                {count}
              </span>
              <span className="text-xs font-bold text-slate-700">{cfg.label}</span>
            </button>
          );
        })}
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map(n => (
            <div key={n} className="h-28 bg-slate-100 rounded-2xl animate-pulse" />
          ))}
        </div>
      ) : filtered.length > 0 ? (
        <div className="space-y-4">
          {filtered.map(order => {
            const cfg = STATUS_CONFIG[order.status];
            const isUpdating = updating === order.id;

            return (
              <div
                key={order.id}
                className="bg-white border border-slate-100 hover:border-slate-200 rounded-2xl p-5 shadow-sm transition-all"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <p className="font-black text-slate-800 text-sm">#{order.id}</p>
                      <span className={`flex items-center gap-1 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${cfg.badge}`}>
                        {cfg.icon} {cfg.label}
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-400 font-medium truncate mb-1">📍 {order.address}</p>
                    <p className="text-[10px] text-slate-400 font-medium">
                      {new Date(order.createdAt).toLocaleString(undefined, {
                        month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                      })}
                    </p>

                    <div className="mt-2 flex flex-wrap gap-1">
                      {order.items.map((item, idx) => (
                        <span key={idx} className="text-[10px] bg-slate-50 border border-slate-100 text-slate-500 px-1.5 py-0.5 rounded font-medium">
                          {item.quantity}× {item.name}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-row sm:flex-col items-center sm:items-end gap-4 sm:gap-3 shrink-0">
                    <div className="text-right">
                      <p className="text-[10px] text-slate-400 font-bold uppercase">Total</p>
                      <p className="text-base font-black text-primary">${order.total.toFixed(2)}</p>
                    </div>

                    <div className="flex items-center gap-2">

                      {cfg.next && (
                        <button
                          onClick={() => handleAdvanceStatus(order)}
                          disabled={isUpdating}
                          className="flex items-center gap-1.5 bg-primary hover:bg-primary-dark text-white text-[10px] font-black uppercase px-3 py-2 rounded-xl shadow-sm shadow-primary/20 transition-all disabled:opacity-50"
                        >
                          {isUpdating
                            ? <span className="h-3 w-3 border border-white border-t-transparent rounded-full animate-spin" />
                            : STATUS_CONFIG[cfg.next].icon
                          }
                          {isUpdating ? 'Updating...' : `→ ${STATUS_CONFIG[cfg.next].label}`}
                        </button>
                      )}

                      <div className="relative">
                        <select
                          value={order.status}
                          onChange={e => handleSetStatus(order.id, e.target.value)}
                          disabled={isUpdating}
                          className="appearance-none bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-600 text-[10px] font-bold px-2.5 py-2 pr-6 rounded-xl cursor-pointer focus:outline-none disabled:opacity-50"
                        >
                          {STATUS_OPTIONS.map(s => (
                            <option key={s} value={s}>{STATUS_CONFIG[s].label}</option>
                          ))}
                        </select>
                        <ChevronDown size={10} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16 bg-white border border-slate-100 rounded-3xl shadow-sm">
          <p className="text-slate-400 font-semibold text-sm">No orders match your current filters</p>
          <button
            onClick={() => { setSearchQuery(''); setFilterStatus('all'); }}
            className="mt-2 text-xs text-primary font-bold hover:underline"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
