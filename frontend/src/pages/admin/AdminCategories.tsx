import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Category } from '../../types';
import { Plus, Pencil, Trash2, X, Check, AlertCircle, LayoutDashboard, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

const EMOJI_OPTIONS = ['🍕', '🍔', '🍣', '🥗', '🍰', '🌮', '🥪', '🍜', '🍗', '🥩', '🥡', '🫕', '🍱', '🧆', '🥐'];

const AdminCategories: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [icon, setIcon] = useState('🍔');
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchCategories = async () => {
    try {
      const res = await api.get('/categories');
      setCategories(res.data);
    } catch (err) {
      console.error('Failed to fetch categories', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const resetForm = () => {
    setName('');
    setIcon('🍔');
    setFormError(null);
    setFormSuccess(null);
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (cat: Category) => {
    setEditingId(cat.id);
    setName(cat.name);
    setIcon(cat.icon);
    setShowForm(true);
    setFormError(null);
    setFormSuccess(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) { setFormError('Category name is required'); return; }
    setFormError(null);
    setSubmitting(true);
    try {
      if (editingId) {
        await api.put(`/categories/${editingId}`, { name: name.trim(), icon });
        setFormSuccess('Category updated successfully!');
      } else {
        await api.post('/categories', { name: name.trim(), icon });
        setFormSuccess('Category created successfully!');
      }
      await fetchCategories();
      setTimeout(() => resetForm(), 1200);
    } catch (err: any) {
      setFormError(err.response?.data?.message || 'Operation failed');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this category?')) return;
    setDeletingId(id);
    try {
      await api.delete(`/categories/${id}`);
      await fetchCategories();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Delete failed');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pb-16 pt-6">

      <div className="flex items-center gap-2 text-xs text-slate-400 font-semibold mb-6">
        <Link to="/admin/dashboard" className="flex items-center gap-1 hover:text-primary transition-colors">
          <LayoutDashboard size={13} /> Dashboard
        </Link>
        <span>/</span>
        <span className="text-slate-700 flex items-center gap-1">
          <ShoppingBag size={13} /> Categories
        </span>
      </div>


      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">Food Categories</h1>
          <p className="text-sm text-slate-500 font-medium mt-0.5">Manage and organize your menu categories</p>
        </div>
        <button
          onClick={() => { resetForm(); setShowForm(true); }}
          className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-md shadow-primary/20 transition-all"
        >
          <Plus size={15} /> Add Category
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

        <div className="lg:col-span-7">
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6].map(n => (
                <div key={n} className="h-24 bg-slate-100 rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className="bg-white border border-slate-100 rounded-2xl p-4 flex flex-col items-center gap-2 shadow-sm hover:border-primary/20 hover:shadow-md transition-all group relative"
                >
                  <span className="text-4xl">{cat.icon}</span>
                  <p className="font-extrabold text-slate-800 text-sm">{cat.name}</p>
                  <p className="text-[10px] text-slate-400 font-mono">#{cat.id.split('-')[1]}</p>


                  <div className="absolute inset-0 rounded-2xl flex items-center justify-center gap-2 bg-white/90 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <button
                      onClick={() => handleEdit(cat)}
                      className="h-9 w-9 bg-slate-800 hover:bg-slate-900 text-white rounded-xl flex items-center justify-center transition-colors shadow-sm"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      onClick={() => handleDelete(cat.id)}
                      disabled={deletingId === cat.id}
                      className="h-9 w-9 bg-red-500 hover:bg-red-600 text-white rounded-xl flex items-center justify-center transition-colors shadow-sm disabled:opacity-50"
                    >
                      {deletingId === cat.id
                        ? <span className="h-3.5 w-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        : <Trash2 size={14} />
                      }
                    </button>
                  </div>
                </div>
              ))}


              <button
                onClick={() => { resetForm(); setShowForm(true); }}
                className="border-2 border-dashed border-slate-200 hover:border-primary rounded-2xl p-4 flex flex-col items-center justify-center gap-2 text-slate-400 hover:text-primary transition-all group min-h-[96px]"
              >
                <Plus size={22} className="group-hover:scale-110 transition-transform" />
                <span className="text-xs font-bold">Add New</span>
              </button>
            </div>
          )}
        </div>

        {showForm && (
          <div className="lg:col-span-5 animate-scale-in">
            <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-md">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-extrabold text-slate-800 text-sm">
                  {editingId ? 'Edit Category' : 'New Category'}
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

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">Category Name *</label>
                  <input
                    type="text"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="e.g. Pasta"
                    className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-slate-50/50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">Select Icon</label>
                  <div className="flex flex-wrap gap-2">
                    {EMOJI_OPTIONS.map(emoji => (
                      <button
                        key={emoji}
                        type="button"
                        onClick={() => setIcon(emoji)}
                        className={`text-xl p-2 rounded-xl border transition-all ${
                          icon === emoji
                            ? 'border-primary bg-primary/5 scale-110 shadow-sm'
                            : 'border-slate-100 bg-white hover:border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                  <div className="mt-3 flex items-center gap-2 bg-slate-50 border border-slate-100 rounded-xl p-2.5 text-sm">
                    <span className="text-2xl">{icon}</span>
                    <span className="font-bold text-slate-700">{name || 'Preview Name'}</span>
                  </div>
                </div>

                <div className="flex gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-xs py-2.5 rounded-xl transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 bg-primary hover:bg-primary-dark text-white font-bold text-xs py-2.5 rounded-xl shadow-md shadow-primary/20 transition-all disabled:opacity-50 flex items-center justify-center gap-1.5"
                  >
                    {submitting
                      ? <span className="h-3.5 w-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      : editingId ? 'Update' : 'Create'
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

export default AdminCategories;
