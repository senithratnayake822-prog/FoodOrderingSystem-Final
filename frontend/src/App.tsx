import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

const Home = lazy(() => import('./pages/Home'));
const FoodDetail = lazy(() => import('./pages/FoodDetail'));
const Cart = lazy(() => import('./pages/Cart'));
const Tracking = lazy(() => import('./pages/Tracking'));
const Profile = lazy(() => import('./pages/Profile'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));

const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const AdminCategories = lazy(() => import('./pages/admin/AdminCategories'));
const AdminFoods = lazy(() => import('./pages/admin/AdminFoods'));
const AdminOrders = lazy(() => import('./pages/admin/AdminOrders'));

const PageLoader: React.FC = () => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center">
    <div className="relative w-12 h-12">
      <div className="absolute inset-0 border-4 border-primary/20 rounded-full" />
      <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
    <p className="mt-4 text-sm text-slate-400 font-semibold animate-pulse">Loading...</p>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <div className="flex flex-col min-h-screen">
            <Navbar />


            <main className="flex-1 pb-16 md:pb-0">
              <Suspense fallback={<PageLoader />}>
                <Routes>

                  <Route path="/" element={<Home />} />
                  <Route path="/food/:id" element={<FoodDetail />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />

                  <Route path="/cart" element={
                    <ProtectedRoute allowedRoles={['customer', 'admin']}>
                      <Cart />
                    </ProtectedRoute>
                  } />
                  <Route path="/tracking/:orderId" element={
                    <ProtectedRoute allowedRoles={['customer', 'admin']}>
                      <Tracking />
                    </ProtectedRoute>
                  } />
                  <Route path="/profile" element={
                    <ProtectedRoute>
                      <Profile />
                    </ProtectedRoute>
                  } />

                  <Route path="/admin/dashboard" element={
                    <ProtectedRoute allowedRoles={['admin']}>
                      <AdminDashboard />
                    </ProtectedRoute>
                  } />
                  <Route path="/admin/categories" element={
                    <ProtectedRoute allowedRoles={['admin']}>
                      <AdminCategories />
                    </ProtectedRoute>
                  } />
                  <Route path="/admin/foods" element={
                    <ProtectedRoute allowedRoles={['admin']}>
                      <AdminFoods />
                    </ProtectedRoute>
                  } />
                  <Route path="/admin/orders" element={
                    <ProtectedRoute allowedRoles={['admin']}>
                      <AdminOrders />
                    </ProtectedRoute>
                  } />

                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </Suspense>
            </main>
          </div>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
