import React, { useState } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { 
  ShoppingBag, 
  User as UserIcon, 
  LogOut, 
  MapPin, 
  Menu, 
  X, 
  LayoutDashboard, 
  Home, 
  Compass, 
  Receipt, 
  Percent, 
  Settings 
} from 'lucide-react';

const Navbar: React.FC = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const getLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-1.5 px-3 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
      isActive 
        ? 'text-primary bg-primary/10' 
        : 'text-slate-600 hover:text-primary hover:bg-slate-50'
    }`;

  const getMobileBottomClass = (path: string) => {
    const isActive = location.pathname === path;
    return `flex flex-col items-center justify-center flex-1 py-2 text-xs font-medium transition-all duration-200 ${
      isActive ? 'text-primary' : 'text-slate-400 hover:text-slate-600'
    }`;
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-slate-100 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-md shadow-primary/20">
              <ShoppingBag size={22} className="stroke-[2.5]" />
            </div>
            <span className="font-sans text-xl font-extrabold tracking-tight text-slate-900 sm:block">
              Foodie<span className="text-primary">Express</span>
            </span>
          </Link>

          {isAuthenticated && user?.address && (
            <div className="hidden lg:flex items-center gap-2 text-xs text-slate-500 max-w-xs truncate">
              <MapPin size={14} className="text-primary shrink-0" />
              <span>Deliver to: <strong className="text-slate-700 font-semibold">{user.address}</strong></span>
            </div>
          )}

          <nav className="hidden md:flex items-center gap-1">
            <NavLink to="/" end className={getLinkClass}>
              Home
            </NavLink>
            {isAuthenticated && (
              <NavLink to="/profile" className={getLinkClass}>
                Profile
              </NavLink>
            )}
            
            {isAuthenticated && user?.role === 'admin' && (
              <NavLink to="/admin/dashboard" className={({ isActive }) => 
                `flex items-center gap-1.5 px-3 py-2 rounded-lg font-semibold text-sm transition-all duration-200 ${
                  isActive 
                    ? 'text-orange-700 bg-orange-100' 
                    : 'text-orange-600 bg-orange-50 hover:bg-orange-100'
                }`
              }>
                <LayoutDashboard size={15} />
                Admin Panel
              </NavLink>
            )}
          </nav>

          <div className="flex items-center gap-4">
            <Link 
              to="/cart" 
              className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-100 bg-white text-slate-600 shadow-sm transition-all duration-200 hover:border-primary/20 hover:text-primary hover:shadow-md"
            >
              <ShoppingBag size={20} />
              {itemCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 animate-scale-in items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white ring-2 ring-white">
                  {itemCount}
                </span>
              )}
            </Link>

            {isAuthenticated && user ? (
              <div className="relative">
                <button
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  className="flex items-center gap-2 rounded-xl p-1 pr-2 hover:bg-slate-50 transition-colors duration-200 focus:outline-none"
                >
                  <img
                    src={user.avatarUrl}
                    alt={user.name}
                    className="h-8 w-8 rounded-lg object-cover ring-2 ring-primary/10"
                  />
                  <span className="hidden sm:inline text-sm font-semibold text-slate-700 max-w-[100px] truncate">
                    {user.name}
                  </span>
                </button>

                {profileDropdownOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-30" 
                      onClick={() => setProfileDropdownOpen(false)}
                    />
                    <div className="absolute right-0 mt-2 w-56 origin-top-right rounded-xl bg-white p-2 shadow-xl ring-1 ring-black/5 z-40 animate-scale-in">
                      <div className="px-3 py-2 border-b border-slate-50">
                        <p className="text-xs text-slate-400">Signed in as</p>
                        <p className="text-sm font-bold text-slate-800 truncate">{user.name}</p>
                        <span className="inline-block mt-1 px-2 py-0.5 text-[9px] uppercase font-bold tracking-wider text-primary bg-primary/10 rounded">
                          {user.role}
                        </span>
                      </div>
                      
                      <Link
                        to="/profile"
                        onClick={() => setProfileDropdownOpen(false)}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-50 transition-colors duration-150"
                      >
                        <UserIcon size={16} className="text-slate-400" />
                        My Profile
                      </Link>

                      {user.role === 'admin' && (
                        <Link
                          to="/admin/dashboard"
                          onClick={() => setProfileDropdownOpen(false)}
                          className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-orange-600 hover:bg-orange-50 transition-colors duration-150 font-medium"
                        >
                          <LayoutDashboard size={16} />
                          Admin Panel
                        </Link>
                      )}

                      <button
                        onClick={() => {
                          setProfileDropdownOpen(false);
                          logout();
                          navigate('/login');
                        }}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors duration-150 border-t border-slate-50 mt-1"
                      >
                        <LogOut size={16} />
                        Sign Out
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Link
                  to="/login"
                  className="rounded-xl px-4 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white shadow-md shadow-primary/15 hover:bg-primary-dark hover:shadow-lg transition-all"
                >
                  Sign Up
                </Link>
              </div>
            )}

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-100 bg-white text-slate-600 shadow-sm md:hidden hover:bg-slate-50 transition-all focus:outline-none"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <>
          <div 
            className="fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-sm md:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 z-50 w-64 bg-white p-6 shadow-2xl md:hidden animate-fade-in-up flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-8">
                <span className="text-lg font-bold text-slate-900">Navigation</span>
                <button 
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 rounded-lg hover:bg-slate-50 text-slate-500"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex flex-col gap-2">
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium ${location.pathname === '/' ? 'bg-primary/10 text-primary' : 'text-slate-600'}`}
                >
                  <Home size={18} /> Home
                </Link>
                
                {isAuthenticated && (
                  <Link
                    to="/profile"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium ${location.pathname === '/profile' ? 'bg-primary/10 text-primary' : 'text-slate-600'}`}
                  >
                    <UserIcon size={18} /> Profile & Orders
                  </Link>
                )}

                {isAuthenticated && user?.role === 'admin' && (
                  <Link
                    to="/admin/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl font-bold bg-orange-50 text-orange-600"
                  >
                    <LayoutDashboard size={18} /> Admin Dashboard
                  </Link>
                )}
              </div>
            </div>

            <div className="pt-6 border-t border-slate-50">
              {isAuthenticated ? (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    logout();
                    navigate('/login');
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-100 bg-red-50 py-3 text-sm font-semibold text-red-600 hover:bg-red-100 transition-colors"
                >
                  <LogOut size={16} /> Sign Out
                </button>
              ) : (
                <div className="flex flex-col gap-2">
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex w-full items-center justify-center rounded-xl border border-slate-100 py-2.5 text-sm font-semibold text-slate-700"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex w-full items-center justify-center rounded-xl bg-primary py-2.5 text-sm font-semibold text-white shadow-md shadow-primary/10"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      <div className="fixed bottom-0 left-0 right-0 z-40 h-16 border-t border-slate-100 bg-white/95 backdrop-blur-md md:hidden flex items-center justify-around px-2 shadow-lg shadow-black/10">
        <Link to="/" className={getMobileBottomClass('/')}>
          <Home size={22} className="mb-0.5" />
          <span>Home</span>
        </Link>
        <Link to="/profile" className={getMobileBottomClass('/profile')}>
          <Receipt size={22} className="mb-0.5" />
          <span>Orders</span>
        </Link>
        {isAuthenticated ? (
          <Link to="/profile" className={getMobileBottomClass('/profile')}>
            <UserIcon size={22} className="mb-0.5" />
            <span>Profile</span>
          </Link>
        ) : (
          <Link to="/login" className={getMobileBottomClass('/login')}>
            <UserIcon size={22} className="mb-0.5" />
            <span>Login</span>
          </Link>
        )}
      </div>
    </>
  );
};

export default Navbar;
