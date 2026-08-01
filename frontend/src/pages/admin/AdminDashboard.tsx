import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { FoodItem, Category, Order } from '../../types';
import {
  LayoutDashboard,
  ShoppingBag,
  UtensilsCrossed,
  ClipboardList,
  TrendingUp,
  Users,
  DollarSign,
  ArrowRight,
  Package,
  CheckCircle2,
  Clock,
  Truck
} from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const [foods, setFoods] = useState<FoodItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [foodsRes, catsRes, ordersRes] = await Promise.all([
          api.get('/food'),
          api.get('/categories'),
          api.get('/orders'),
        ]);
        setFoods(foodsRes.data);
        setCategories(catsRes.data);
        setOrders(ordersRes.data);
      } catch (err) {
        console.error('Admin dashboard fetch failed', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const activeOrders = orders.filter(o => o.status !== 'DELIVERED' && o.status !== 'CANCELLED').length;
  const deliveredOrders = orders.filter(o => o.status === 'DELIVERED').length;

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'PLACED': return <Package size={14} className="text-slate-400" />;
      case 'PREPARING': return <Clock size={14} className="text-amber-500" />;
      case 'DELIVERED': return <CheckCircle2 size={14} className="text-emerald-500" />;
      case 'CANCELLED': return <CheckCircle2 size={14} className="text-red-500" />;
      default: return <Package size={14} className="text-slate-400" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const config: any = {
      PLACED: 'bg-slate-100 text-slate-600',
      PREPARING: 'bg-amber-100 text-amber-700',
      DELIVERED: 'bg-emerald-100 text-emerald-700',
      CANCELLED: 'bg-red-100 text-red-700',
    };
    return (
      <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${config[status] || 'bg-slate-100'}`}>
        {status?.replace('_', ' ')}
      </span>
    );
  };

  const statsCards = [
    {
      label: 'Total Revenue',
      value: `$${totalRevenue.toFixed(2)}`,
      icon: DollarSign,
      color: 'bg-emerald-50 text-emerald-600 border-emerald-100',
      iconBg: 'bg-emerald-500',
    },
    {
      label: 'Total Orders',
      value: orders.length,
      icon: ClipboardList,
      color: 'bg-blue-50 text-blue-600 border-blue-100',
      iconBg: 'bg-blue-500',
    },
    {
      label: 'Active Orders',
      value: activeOrders,
      icon: TrendingUp,
      color: 'bg-amber-50 text-amber-600 border-amber-100',
      iconBg: 'bg-amber-500',
    },
    {
      label: 'Food Items',
      value: foods.length,
      icon: UtensilsCrossed,
      color: 'bg-primary/5 text-primary border-primary/10',
      iconBg: 'bg-primary',
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 pt-6">

      <div className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          <LayoutDashboard size={20} className="text-primary" />
          <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">Admin Dashboard</h1>
        </div>
        <p className="text-sm text-slate-500 font-medium">
          Manage your restaurant platform — track orders, update menus, and monitor performance.
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[1, 2, 3, 4].map(n => (
            <div key={n} className="h-24 bg-slate-100 rounded-2xl animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {statsCards.map((card) => (
            <div
              key={card.label}
              className={`bg-white border rounded-2xl p-4 shadow-sm flex flex-col gap-3 ${card.color}`}
            >
              <div className={`w-9 h-9 ${card.iconBg} rounded-xl flex items-center justify-center shadow-sm`}>
                <card.icon size={18} className="text-white" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider opacity-70">{card.label}</p>
                <p className="text-2xl font-black tracking-tight">{card.value}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        <Link
          to="/admin/categories"
          className="group bg-white border border-slate-100 hover:border-primary/20 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-200 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors text-primary">
              <ShoppingBag size={18} />
            </div>
            <div>
              <p className="font-extrabold text-slate-800 text-sm">Categories</p>
              <p className="text-[10px] text-slate-400 font-medium">{categories.length} active</p>
            </div>
          </div>
          <ArrowRight size={16} className="text-slate-400 group-hover:text-primary transition-colors" />
        </Link>

        <Link
          to="/admin/foods"
          className="group bg-white border border-slate-100 hover:border-primary/20 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-200 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors text-primary">
              <UtensilsCrossed size={18} />
            </div>
            <div>
              <p className="font-extrabold text-slate-800 text-sm">Food Items</p>
              <p className="text-[10px] text-slate-400 font-medium">{foods.length} items on menu</p>
            </div>
          </div>
          <ArrowRight size={16} className="text-slate-400 group-hover:text-primary transition-colors" />
        </Link>

        <Link
          to="/admin/orders"
          className="group bg-white border border-slate-100 hover:border-primary/20 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-200 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors text-primary relative">
              <ClipboardList size={18} />
              {activeOrders > 0 && (
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-[9px] font-black rounded-full flex items-center justify-center animate-pulse">
                  {activeOrders}
                </span>
              )}
            </div>
            <div>
              <p className="font-extrabold text-slate-800 text-sm">Orders</p>
              <p className="text-[10px] text-slate-400 font-medium">{activeOrders} active, {deliveredOrders} completed</p>
            </div>
          </div>
          <ArrowRight size={16} className="text-slate-400 group-hover:text-primary transition-colors" />
        </Link>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-extrabold text-slate-800">Recent Orders</h2>
          <Link to="/admin/orders" className="text-xs text-primary font-bold hover:underline flex items-center gap-0.5">
            See All <ArrowRight size={12} />
          </Link>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map(n => (
              <div key={n} className="h-16 bg-slate-100 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : orders.length > 0 ? (
          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 text-left">
                    <th className="px-4 py-3 font-extrabold text-slate-500 uppercase tracking-wider">Order ID</th>
                    <th className="px-4 py-3 font-extrabold text-slate-500 uppercase tracking-wider">Items</th>
                    <th className="px-4 py-3 font-extrabold text-slate-500 uppercase tracking-wider">Total</th>
                    <th className="px-4 py-3 font-extrabold text-slate-500 uppercase tracking-wider">Status</th>
                    <th className="px-4 py-3 font-extrabold text-slate-500 uppercase tracking-wider">Date</th>
                    <th className="px-4 py-3 font-extrabold text-slate-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {orders.slice(0, 5).map((order) => (
                    <tr key={order.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-4 py-3 font-black text-slate-800">#{order.id}</td>
                      <td className="px-4 py-3 text-slate-500 font-medium">
                        {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                      </td>
                      <td className="px-4 py-3 font-extrabold text-primary">${order.total.toFixed(2)}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          {getStatusIcon(order.status)}
                          {getStatusBadge(order.status)}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-slate-400 font-medium">
                        {new Date(order.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                      </td>
                      <td className="px-4 py-3">
                        <Link
                          to="/admin/orders"
                          className="text-primary font-bold hover:underline"
                        >
                          Manage
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="text-center py-12 bg-white border border-slate-100 rounded-2xl text-sm text-slate-400 font-medium">
            No orders placed yet. Orders will appear here once customers start ordering.
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
