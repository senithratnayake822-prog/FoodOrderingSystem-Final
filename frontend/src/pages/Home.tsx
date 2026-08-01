import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Star, ShoppingBag, Flame, Sparkles, Filter, Plus, Check } from 'lucide-react';
import { FoodItem, Category } from '../types';
import { useCart } from '../context/CartContext';
import api from '../services/api';

const Home: React.FC = () => {
  const { addToCart } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [categories, setCategories] = useState<Category[]>([]);
  const [foods, setFoods] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [addedIds, setAddedIds] = useState<{ [id: string]: boolean }>({});

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [catRes, foodRes] = await Promise.allSettled([
        api.get('/categories'),
        api.get('/food'),
      ]);

      if (catRes.status === 'fulfilled' && Array.isArray(catRes.value.data) && catRes.value.data.length > 0) {
        setCategories([{ id: 'all', name: 'All', icon: '🍽️' }, ...catRes.value.data]);
      }

      if (foodRes.status === 'fulfilled' && Array.isArray(foodRes.value.data) && foodRes.value.data.length > 0) {
        setFoods(foodRes.value.data);
      }
    } catch (err) {
      console.warn('Backend API not reachable, using fallback dataset', err);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickAdd = (e: React.MouseEvent, food: FoodItem) => {
    e.preventDefault();
    e.stopPropagation();
    if (food.isAvailable === false || food.status === 'OUT_OF_STOCK') return; 
    addToCart(food, 1);
    setAddedIds((prev) => ({ ...prev, [food.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [food.id]: false }));
    }, 1200);
  };

  const filteredFoods = foods.filter((food) => {
    const matchesSearch = food.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      food.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedCategory === 'all' || String(food.categoryId).toLowerCase() === String(selectedCategory).toLowerCase();
    return matchesSearch && matchesCat;
  });

  const hotDeals = foods.filter((f) => f.isHotDeal);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 pb-20">
      <section className="relative overflow-hidden bg-gradient-to-r from-orange-600 via-amber-600 to-rose-600 px-4 py-16 sm:px-8 sm:py-24 text-white shadow-xl">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/10 via-transparent to-black/30 pointer-events-none" />
        <div className="max-w-6xl mx-auto relative z-10 text-center sm:text-left flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-wider text-amber-200 mb-4 border border-white/20">
              <Sparkles size={14} /> Delicious Meals Delivered Fast
            </span>
            <h1 className="text-4xl sm:text-5xl font-black leading-tight tracking-tight mb-4 drop-shadow-md">
              Craving Something Extraordinary?
            </h1>
            <p className="text-amber-100 text-lg mb-8 leading-relaxed">
              Order hot, freshly prepared dishes from top-rated kitchens around you with super-fast delivery.
            </p>

            <div className="relative max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search pizzas, burgers, drinks..."
                className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white text-slate-900 font-medium placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-amber-300 shadow-lg"
              />
            </div>
          </div>

          <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex-shrink-0 hidden md:block">
            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80"
              alt="Delicious Food Spread"
              className="w-full h-full object-cover rounded-3xl shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-300 border-4 border-white/20"
            />
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        
        <section className="mb-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold flex items-center gap-2 text-slate-100">
              <Filter size={20} className="text-amber-400" /> Categories
            </h2>
          </div>
          <div className="flex items-center gap-3 overflow-x-auto pb-4 scrollbar-none">
            {categories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl font-semibold text-sm whitespace-nowrap transition-all duration-200 shadow-md ${
                    active
                      ? 'bg-amber-500 text-slate-950 scale-105 shadow-amber-500/20'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700'
                  }`}
                >
                  <span className="text-base">{cat.icon}</span>
                  {cat.name}
                </button>
              );
            })}
          </div>
        </section>

        {hotDeals.length > 0 && selectedCategory === 'all' && !searchQuery && (
          <section className="mb-12">
            <div className="flex items-center gap-2 mb-6">
              <Flame className="text-rose-500 fill-rose-500 animate-pulse" size={24} />
              <h2 className="text-2xl font-extrabold text-white">Hot Special Deals</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {hotDeals.map((item) => (
                <Link
                  key={item.id}
                  to={`/food/${item.id}`}
                  className="group relative bg-gradient-to-br from-slate-800 to-slate-850 rounded-3xl p-4 border border-slate-700/80 hover:border-amber-500/50 transition-all duration-300 shadow-xl flex gap-4 items-center"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-2xl group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="flex-1 min-w-0">
                    {item.discountPercentage && (
                      <span className="inline-block px-2 py-0.5 rounded-md bg-rose-500 text-white font-black text-[10px] uppercase mb-1">
                        {item.discountPercentage}% OFF
                      </span>
                    )}
                    <h3 className="font-bold text-white text-base truncate group-hover:text-amber-400 transition-colors">
                      {item.name}
                    </h3>
                    <div className="flex items-center gap-1 my-1 text-amber-400 text-xs font-semibold">
                      <Star size={13} className="fill-amber-400" />
                      <span>{item.rating}</span>
                    </div>
                    <p className="text-amber-400 font-black text-lg">${item.price.toFixed(2)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">
              {selectedCategory === 'all' ? 'Explore Our Menu' : `${categories.find(c => c.id === selectedCategory)?.name || 'Menu'} Specials`}
            </h2>
            <span className="text-xs font-semibold text-slate-400 bg-slate-800 px-3 py-1.5 rounded-full border border-slate-700">
              Showing {filteredFoods.length} items
            </span>
          </div>

          {filteredFoods.length === 0 ? (
            <div className="text-center py-16 bg-slate-800/40 rounded-3xl border border-slate-800">
              <ShoppingBag className="mx-auto text-slate-600 mb-3" size={48} />
              <h3 className="text-lg font-bold text-slate-300">No food items found</h3>
              <p className="text-sm text-slate-500 mt-1">Try searching for something else or clear filters.</p>
              <button
                onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
                className="mt-4 px-4 py-2 bg-amber-500 text-slate-950 font-bold rounded-xl text-sm hover:bg-amber-400 transition-colors"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredFoods.map((food) => (
                <div
                  key={food.id}
                  className="group bg-slate-800/90 rounded-3xl overflow-hidden border border-slate-700/80 hover:border-amber-500/50 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
                >
                  <Link to={`/food/${food.id}`} className="relative block overflow-hidden">
                    <img
                      src={food.image}
                      alt={food.name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3 bg-slate-950/70 backdrop-blur-md px-2.5 py-1 rounded-full text-amber-400 text-xs font-bold flex items-center gap-1 border border-white/10">
                      <Star size={12} className="fill-amber-400" />
                      <span>{food.rating}</span>
                    </div>
                  </Link>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <Link to={`/food/${food.id}`}>
                        <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
                          {food.name}
                        </h3>
                      </Link>
                      <p className="text-slate-400 text-xs line-clamp-2 mt-1 mb-4 leading-relaxed">
                        {food.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-700/60">
                      <div>
                        <span className="text-xs text-slate-400 block font-medium">Price</span>
                        <span className="text-xl font-extrabold text-amber-400">${food.price.toFixed(2)}</span>
                      </div>

                      <button
                        onClick={(e) => handleQuickAdd(e, food)}
                        disabled={food.isAvailable === false || food.status === 'OUT_OF_STOCK'}
                        className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shadow-md ${
                          food.isAvailable === false || food.status === 'OUT_OF_STOCK'
                            ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
                            : addedIds[food.id]
                            ? 'bg-emerald-500 text-white scale-105'
                            : 'bg-amber-500 hover:bg-amber-400 text-slate-950 hover:shadow-amber-500/25'
                        }`}
                      >
                        {food.isAvailable === false || food.status === 'OUT_OF_STOCK' ? (
                          <>Out of Stock</>
                        ) : addedIds[food.id] ? (
                          <>
                            <Check size={14} /> Added!
                          </>
                        ) : (
                          <>
                            <Plus size={14} /> Add to Cart
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Home;
