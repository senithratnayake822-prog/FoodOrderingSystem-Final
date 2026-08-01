import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { FoodItem, Category } from '../../types';
import { Plus, Pencil, Trash2, X, Check, AlertCircle, LayoutDashboard, UtensilsCrossed, Search, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminFoods: React.FC = () => {
  const [foods, setFoods] = useState<FoodItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const [fName, setFName] = useState('');
  const [fDescription, setFDescription] = useState('');
  const [fPrice, setFPrice] = useState('');
  const [fImage, setFImage] = useState('');
  const [fCategoryId, setFCategoryId] = useState('');
  const [fIsHotDeal, setFIsHotDeal] = useState(false);
  const [fDiscount, setFDiscount] = useState('0');
  const [fIsAvailable, setFIsAvailable] = useState<boolean>(true);

  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      const [foodsRes, catsRes] = await Promise.all([
        api.get('/food'),
        api.get('/categories'),
      ]);
      setFoods(foodsRes.data);
      setCategories(catsRes.data);
    } catch (err) {
      console.error('Failed to fetch admin foods data', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const resetForm = () => {
    setFName(''); setFDescription(''); setFPrice(''); setFImage('');
    setFCategoryId(categories[0]?.id || '');
    setFIsHotDeal(false); setFDiscount('0');
    setFIsAvailable(true);
    setFormError(null); setFormSuccess(null);
    setEditingId(null); setShowForm(false);
  };

  const handleEdit = (food: FoodItem) => {
    setEditingId(food.id);
    setFName(food.name);
    setFDescription(food.description);
    setFPrice(food.price.toFixed(2));
    setFImage(food.image);
    setFCategoryId(food.categoryId);
    setFIsHotDeal(food.isHotDeal || false);
    setFDiscount((food.discountPercentage || 0).toString());
    setFIsAvailable(food.isAvailable ?? true);
    setFormError(null);
    setFormSuccess(null);
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fName.trim() || !fPrice || !fCategoryId) {
      setFormError('Name, price, and category are required');
      return;
    }
    if (isNaN(parseFloat(fPrice)) || parseFloat(fPrice) <= 0) {
      setFormError('Price must be a positive number');
      return;
    }
    setFormError(null);
    setSubmitting(true);
    try {
      const payload = {
        name: fName.trim(),
        description: fDescription.trim(),
        price: fPrice,
        image: fImage.trim() || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=60',
        categoryId: fCategoryId,
        isAvailable: fIsAvailable,
        isHotDeal: fIsHotDeal,
        discountPercentage: fIsHotDeal ? parseInt(fDiscount) : 0,
      };
      if (editingId) {
        await api.patch(`/food/${editingId}`, payload);
        setFormSuccess('Food item updated!');
      } else {
        await api.post('/food', payload);
        setFormSuccess('Food item created!');
      }
      await fetchData();
      setTimeout(() => resetForm(), 1200);
    } catch (err: any) {
      setFormError(err.response?.data?.message || 'Operation failed');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this food item?')) return;
    setDeletingId(id);
    try {
      await api.delete(`/food/${id}`);
      await fetchData();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Delete failed');
    } finally {
      setDeletingId(null);
    }
  };

  const handleToggleAvailability = async (food: FoodItem) => {
    try {
      await api.patch(`/food/${food.id}`, { isAvailable: !food.isAvailable });
      await fetchData();
    } catch (err) {
      alert('Failed to update availability');
    }
  };

  const filtered = foods.filter(f => {
    const matchSearch = f.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCat = filterCategory === 'all' || f.categoryId === filterCategory;
    return matchSearch && matchCat;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 pt-6">

      <div className="flex items-center gap-2 text-xs text-slate-400 font-semibold mb-6">
        <Link to="/admin/dashboard" className="flex items-center gap-1 hover:text-primary transition-colors">
          <LayoutDashboard size={13} /> Dashboard
        </Link>
        <span>/</span>
        <span className="text-slate-700 flex items-center gap-1">
          <UtensilsCrossed size={13} /> Food Items
        </span>
      </div>


      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">Food Items</h1>
          <p className="text-sm text-slate-500 font-medium mt-0.5">{foods.length} total items on the menu</p>
        </div>
        <button
          onClick={() => { resetForm(); setShowForm(true); setTimeout(() => setFCategoryId(categories[0]?.id || ''), 50); }}
          className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-md shadow-primary/20 transition-all"
        >
          <Plus size={15} /> Add Food
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        <div className="xl:col-span-7 space-y-4">

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search food items..."
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white"
              />
            </div>
            <select
              value={filterCategory}
              onChange={e => setFilterCategory(e.target.value)}
              className="border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white text-slate-700 font-semibold"
            >
              <option value="all">All Categories</option>
              {categories.map(c => (
                <option key={c.id} value={c.id}>{c.icon} {c.name}</option>
              ))}
            </select>
          </div>

          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3, 4].map(n => (
                <div key={n} className="h-20 bg-slate-100 rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : filtered.length > 0 ? (
            <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-100 text-left">
                      <th className="px-4 py-3 font-extrabold text-slate-500 uppercase tracking-wider">Item</th>
                      <th className="px-4 py-3 font-extrabold text-slate-500 uppercase tracking-wider">Category</th>
                      <th className="px-4 py-3 font-extrabold text-slate-500 uppercase tracking-wider">Price</th>
                      <th className="px-4 py-3 font-extrabold text-slate-500 uppercase tracking-wider">Rating</th>
                      <th className="px-4 py-3 font-extrabold text-slate-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {filtered.map(food => {
                      const cat = categories.find(c => c.id === food.categoryId);
                      return (
                        <tr key={food.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <img
                                src={food.image}
                                alt={food.name}
                                className="h-10 w-10 rounded-lg object-cover shrink-0"
                              />
                              <div className="min-w-0">
                                <p className="font-bold text-slate-800 truncate max-w-[140px]">{food.name}</p>
                                {food.isHotDeal && (
                                  <span className="text-[9px] bg-primary/10 text-primary font-bold px-1.5 py-0.5 rounded uppercase">
                                    {food.discountPercentage}% OFF Deal
                                  </span>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3 font-semibold text-slate-500">
                            {cat ? `${cat.icon} ${cat.name}` : '—'}
                          </td>
                          <td className="px-4 py-3 font-black text-primary">${food.price.toFixed(2)}</td>
                          <td className="px-4 py-3">
                            <span className="flex items-center gap-1 font-bold text-amber-600">
                              <Star size={11} className="fill-amber-500 text-amber-500" />
                              {food.rating}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() => handleToggleAvailability(food)}
                                title={food.isAvailable !== false ? "Mark Out of Stock" : "Mark Available"}
                                className={`h-7 w-7 rounded-lg flex items-center justify-center transition-colors ${
                                  food.isAvailable !== false 
                                    ? 'bg-emerald-50 text-emerald-600 hover:bg-emerald-500 hover:text-white' 
                                    : 'bg-red-50 text-red-600 hover:bg-red-500 hover:text-white'
                                }`}
                              >
                                <span className={`h-2.5 w-2.5 rounded-full ${food.isAvailable !== false ? 'bg-current' : 'border-2 border-current'}`} />
                              </button>
                              <button
                                onClick={() => handleEdit(food)}
                                className="h-7 w-7 bg-slate-100 hover:bg-slate-800 hover:text-white text-slate-600 rounded-lg flex items-center justify-center transition-colors"
                              >
                                <Pencil size={12} />
                              </button>
                              <button
                                onClick={() => handleDelete(food.id)}
                                disabled={deletingId === food.id}
                                className="h-7 w-7 bg-red-50 hover:bg-red-500 hover:text-white text-red-500 rounded-lg flex items-center justify-center transition-colors disabled:opacity-50"
                              >
                                {deletingId === food.id
                                  ? <span className="h-3 w-3 border border-current border-t-transparent rounded-full animate-spin" />
                                  : <Trash2 size={12} />
                                }
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 bg-white border border-slate-100 rounded-2xl text-sm text-slate-400 font-medium">
              No food items match your search
            </div>
          )}
        </div>

        {showForm && (
          <div className="xl:col-span-5 animate-scale-in">
            <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-md sticky top-20">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-extrabold text-slate-800 text-sm">
                  {editingId ? 'Edit Food Item' : 'Add New Food Item'}
                </h3>
                <button
                  onClick={resetForm}
                  className="h-7 w-7 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-400 flex items-center justify-center transition-colors"
                >
                  <X size={14} />
                </button>
              </div>

              {formError && (
                <div className="flex items-center gap-2 bg-red-50 border border-red-100 text-red-600 rounded-xl p-3 text-xs mb-4">
                  <AlertCircle size={14} className="shrink-0" /> {formError}
                </div>
              )}
              {formSuccess && (
                <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-100 text-emerald-600 rounded-xl p-3 text-xs mb-4 animate-fade-in-up">
                  <Check size={14} className="shrink-0" /> {formSuccess}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-3 text-xs">
                <div>
                  <label className="block font-bold text-slate-600 mb-1">Name *</label>
                  <input
                    type="text"
                    value={fName}
                    onChange={e => setFName(e.target.value)}
                    placeholder="e.g. Cheesy Margherita"
                    className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-slate-50/50"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-600 mb-1">Description</label>
                  <textarea
                    value={fDescription}
                    onChange={e => setFDescription(e.target.value)}
                    rows={2}
                    placeholder="Short description of the dish..."
                    className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-slate-50/50 resize-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-600 mb-1">Base Price ($) *</label>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      value={fPrice}
                      onChange={e => setFPrice(e.target.value)}
                      placeholder="12.99"
                      className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-slate-50/50"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-600 mb-1">Category *</label>
                    <select
                      value={fCategoryId}
                      onChange={e => setFCategoryId(e.target.value)}
                      className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white"
                    >
                      <option value="">Select...</option>
                      {categories.map(c => (
                        <option key={c.id} value={c.id}>{c.icon} {c.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block font-bold text-slate-600 mb-1">Image URL</label>
                  <input
                    type="url"
                    value={fImage}
                    onChange={e => setFImage(e.target.value)}
                    placeholder="https://unsplash.com/..."
                    className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-slate-50/50"
                  />
                  {fImage && (
                    <img src={fImage} alt="Preview" className="mt-2 h-16 w-24 object-cover rounded-lg border border-slate-100" onError={e => (e.currentTarget.style.display = 'none')} />
                  )}
                </div>

                <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <div
                      onClick={() => setFIsAvailable(!fIsAvailable)}
                      className={`relative w-9 h-5 rounded-full transition-colors ${fIsAvailable ? 'bg-emerald-500' : 'bg-slate-300'}`}
                    >
                      <div className={`absolute top-0.5 h-4 w-4 bg-white rounded-full shadow transition-transform ${fIsAvailable ? 'translate-x-4' : 'translate-x-0.5'}`} />
                    </div>
                    <span className="font-bold text-slate-700">Available in Stock</span>
                  </label>
                </div>

                <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <div
                      onClick={() => setFIsHotDeal(!fIsHotDeal)}
                      className={`relative w-9 h-5 rounded-full transition-colors ${fIsHotDeal ? 'bg-primary' : 'bg-slate-200'}`}
                    >
                      <div className={`absolute top-0.5 h-4 w-4 bg-white rounded-full shadow transition-transform ${fIsHotDeal ? 'translate-x-4' : 'translate-x-0.5'}`} />
                    </div>
                    <span className="font-bold text-slate-700">Mark as Hot Deal</span>
                  </label>
                  {fIsHotDeal && (
                    <div>
                      <label className="block font-bold text-slate-600 mb-1">Discount %</label>
                      <input
                        type="number"
                        min="1"
                        max="90"
                        value={fDiscount}
                        onChange={e => setFDiscount(e.target.value)}
                        className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white"
                      />
                    </div>
                  )}
                </div>

                <div className="flex gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold py-2.5 rounded-xl transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 bg-primary hover:bg-primary-dark text-white font-bold py-2.5 rounded-xl shadow-md shadow-primary/20 transition-all disabled:opacity-50 flex items-center justify-center gap-1.5"
                  >
                    {submitting
                      ? <span className="h-3.5 w-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      : editingId ? 'Update Item' : 'Add Item'
                    }
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminFoods;
