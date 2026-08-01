import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { FoodItem } from '../types';
import { useCart } from '../context/CartContext';
import { ArrowLeft, Heart, Share2, Plus, Minus, Star, CheckCircle } from 'lucide-react';

const FoodDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [food, setFood] = useState<FoodItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState<string[]>([]);
  
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [quantity, setQuantity] = useState<number>(1);
  const [addedAlert, setAddedAlert] = useState(false);

  useEffect(() => {
    const fetchFood = async () => {
      try {
        const res = await api.get('/food');
        const item = res.data.find((f: FoodItem) => String(f.id) === String(id));
        if (item) {
          setFood(item);
          if (item.sizes && item.sizes.length > 0) {
            const hasMedium = item.sizes.find((s: { name: string; price: number }) => s.name === 'Medium');
            setSelectedSize(hasMedium ? 'Medium' : item.sizes[0].name);
          }
        }
      } catch (err) {
        console.error('Error fetching food detail', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFood();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-slate-50">
        <div className="relative w-12 h-12">
          <div className="absolute top-0 left-0 w-full h-full border-4 border-primary/20 rounded-full"></div>
          <div className="absolute top-0 left-0 w-full h-full border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
        <p className="mt-4 text-xs text-slate-500 font-semibold animate-pulse">Loading menu item...</p>
      </div>
    );
  }

  if (!food) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-slate-50 text-center px-4">
        <h2 className="text-xl font-extrabold text-slate-800">Dish not found</h2>
        <p className="text-sm text-slate-400 mt-1 mb-4">This dish may have been removed or is unavailable</p>
        <Link to="/" className="bg-primary text-white font-bold px-6 py-2.5 rounded-xl shadow-md">
          Back to Home
        </Link>
      </div>
    );
  }

  const toggleFavorite = () => {
    if (favorites.includes(food.id)) {
      setFavorites(favorites.filter(fid => fid !== food.id));
    } else {
      setFavorites([...favorites, food.id]);
    }
  };

  const handleExtraToggle = (extraName: string) => {
    if (selectedExtras.includes(extraName)) {
      setSelectedExtras(selectedExtras.filter(e => e !== extraName));
    } else {
      setSelectedExtras([...selectedExtras, extraName]);
    }
  };

  const getCalculatedPrice = (): number => {
    let price = food.price;
    if (selectedSize && food.sizes) {
      const sizeObj = food.sizes.find(s => s.name === selectedSize);
      if (sizeObj) price = sizeObj.price;
    }
    
    if (food.extras) {
      selectedExtras.forEach(extName => {
        const extObj = food.extras?.find(e => e.name === extName);
        if (extObj) price += extObj.price;
      });
    }

    if (food.isHotDeal && food.discountPercentage) {
      price = price * (1 - food.discountPercentage / 100);
    }

    return parseFloat((price * quantity).toFixed(2));
  };

  const handleAddToCart = () => {
    addToCart(food, quantity, selectedSize || undefined, selectedExtras);
    setAddedAlert(true);
    setTimeout(() => {
      setAddedAlert(false);
    }, 2000);
  };

  const hasDiscount = food.isHotDeal && food.discountPercentage;
  const rawUnitPrice = food.price;
  let displayBasePrice = rawUnitPrice;
  if (selectedSize && food.sizes) {
    const sizeObj = food.sizes.find(s => s.name === selectedSize);
    if (sizeObj) displayBasePrice = sizeObj.price;
  }
  
  const finalUnitPrice = hasDiscount 
    ? displayBasePrice * (1 - food.discountPercentage! / 100) 
    : displayBasePrice;

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 pb-20 pt-6">
      
      <div className="flex items-center justify-between mb-4">
        <button 
          onClick={() => navigate(-1)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-100 bg-white text-slate-600 shadow-sm hover:bg-slate-50 transition-colors"
        >
          <ArrowLeft size={18} />
        </button>
        <div className="flex gap-2">
          <button 
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-100 bg-white text-slate-600 shadow-sm hover:bg-slate-50 transition-colors"
          >
            <Share2 size={18} />
          </button>
          <button 
            onClick={toggleFavorite}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-100 bg-white text-slate-600 shadow-sm hover:bg-slate-50 transition-colors"
          >
            <Heart 
              size={18} 
              className={favorites.includes(food.id) ? "fill-red-500 text-red-500" : "text-slate-500"} 
            />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start bg-white rounded-3xl border border-slate-50 p-4 sm:p-6 shadow-xl">
        
        <div className="rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-square relative shadow-inner">
          <img 
            src={food.image} 
            alt={food.name} 
            className="h-full w-full object-cover"
          />
          {hasDiscount && (
            <span className="absolute top-4 left-4 bg-primary text-white text-xs font-extrabold px-3 py-1 rounded-full shadow-md animate-pulse">
              HOT DEAL {food.discountPercentage}% OFF
            </span>
          )}
        </div>

        <div className="flex flex-col justify-between h-full">
          <div>
            <div className="flex items-baseline justify-between gap-2 mb-2">
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-800 tracking-tight leading-tight">
                {food.name}
              </h1>
              <span className="text-xl sm:text-2xl font-black text-primary whitespace-nowrap">
                ${finalUnitPrice.toFixed(2)}
              </span>
            </div>

            <div className="flex gap-2 mb-4">
              <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-100 w-fit px-2 py-0.5 rounded-lg text-xs font-semibold text-slate-600">
                <Star size={13} className="fill-amber-500 text-amber-500 shrink-0" />
                <span>{food.rating} Rating</span>
              </div>
              {food.isAvailable === false && (
                <div className="flex items-center bg-red-50 border border-red-100 w-fit px-2 py-0.5 rounded-lg text-xs font-bold text-red-600 uppercase tracking-wider">
                  Out of Stock
                </div>
              )}
            </div>

            <p className="text-sm text-slate-500 font-medium leading-relaxed mb-6">
              {food.description}
            </p>

            {food.sizes && food.sizes.length > 0 && (
              <div className="mb-6">
                <h3 className="text-sm font-bold text-slate-700 mb-2.5">Size</h3>
                <div className="grid grid-cols-3 gap-3">
                  {food.sizes.map((s) => (
                    <button
                      key={s.name}
                      onClick={() => setSelectedSize(s.name)}
                      className={`flex flex-col p-2.5 border rounded-xl items-center text-center transition-all ${
                        selectedSize === s.name
                          ? 'border-primary bg-primary/5 text-primary font-bold'
                          : 'border-slate-100 bg-white text-slate-500 hover:border-slate-200'
                      }`}
                    >
                      <span className="text-xs font-bold">{s.name}</span>
                      <span className="text-[10px] text-slate-400 font-semibold mt-0.5">${s.price.toFixed(2)}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {food.extras && food.extras.length > 0 && (
              <div className="mb-8">
                <h3 className="text-sm font-bold text-slate-700 mb-2.5">Add Extras</h3>
                <div className="space-y-2.5">
                  {food.extras.map((ext) => {
                    const isChecked = selectedExtras.includes(ext.name);
                    return (
                      <label 
                        key={ext.name}
                        className={`flex items-center justify-between p-3 border rounded-xl cursor-pointer hover:bg-slate-50 transition-all ${
                          isChecked ? 'border-primary/20 bg-primary/5' : 'border-slate-100 bg-white'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => handleExtraToggle(ext.name)}
                            className="rounded border-slate-300 text-primary focus:ring-primary h-4.5 w-4.5"
                          />
                          <span className="text-xs font-bold text-slate-700">{ext.name}</span>
                        </div>
                        <span className="text-xs font-semibold text-slate-500">+${ext.price.toFixed(2)}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div>
            {addedAlert && (
              <div className="flex items-center gap-1.5 justify-center text-xs font-bold bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-xl p-2.5 mb-3.5 animate-fade-in-up">
                <CheckCircle size={15} />
                <span>Added to cart successfully!</span>
              </div>
            )}

            <div className="flex items-center gap-4 bg-slate-50 border border-slate-100/50 p-2.5 rounded-2xl">
              <div className="flex items-center bg-white border border-slate-100 rounded-xl px-2.5 py-1 shadow-sm shrink-0">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-1.5 hover:bg-slate-50 text-slate-500 rounded"
                >
                  <Minus size={14} />
                </button>
                <span className="w-8 text-center text-sm font-extrabold text-slate-800">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-1.5 hover:bg-slate-50 text-slate-500 rounded"
                >
                  <Plus size={14} />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={food.isAvailable === false}
                className="flex-1 bg-primary hover:bg-primary-dark text-white font-extrabold text-sm py-3.5 px-4 rounded-xl shadow-lg shadow-primary/25 hover:shadow-xl transition-all flex items-center justify-between focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span>{food.isAvailable === false ? 'Unavailable' : 'Add to Cart'}</span>
                <span>${getCalculatedPrice().toFixed(2)}</span>
              </button>
            </div>
            
            <div className="mt-4 text-center">
              <Link to="/cart" className="text-xs text-primary font-extrabold hover:underline">
                Go to Cart →
              </Link>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default FoodDetail;
