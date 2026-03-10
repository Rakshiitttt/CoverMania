import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';

// Public Pages
import HomePage from './pages/HomePage';

// Admin Pages
import AdminLogin from './pages/AdminLogin';
import AdminLayout from './layouts/AdminLayout';
import AdminDashboard from './pages/AdminDashboard';
import ProductList from './pages/ProductList';
import ProductForm from './pages/ProductForm';

// Global Components
import CustomCursor from './components/CustomCursor';
import AuthGuard from './components/AuthGuard';

const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.98 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 1.02 }}
    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
  >
    {children}
  </motion.div>
);

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><HomePage /></PageWrapper>} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route element={<AuthGuard />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="products" element={<ProductList />} />
            <Route path="products/new" element={<ProductForm />} />
            <Route path="products/:id" element={<ProductForm />} />
          </Route>
        </Route>
      </Routes>
    </AnimatePresence>
  );
};

const LoadingScreen = () => (
  <div className="fixed inset-0 z-[99999] bg-brand-black flex flex-col items-center justify-center gap-10">
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      className="w-40 h-40 border-8 border-brand-yellow border-t-brand-pink rounded-full blur-xl absolute"
    />
    <div className="relative text-center space-y-4">
      <h2 className="text-6xl md:text-9xl font-display font-black uppercase text-brand-white italic animate-glitch">
        DRIP <br /> <span className="text-brand-pink">LOADING...</span>
      </h2>
      <div className="w-full bg-brand-white/10 h-2 neo-border">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 2.5, ease: "easeInOut" }}
          className="h-full bg-brand-yellow"
        />
      </div>
      <p className="font-display text-xs text-brand-white/20 uppercase tracking-widest pt-4">Preparing the Hub for Main Character Energy</p>
    </div>
  </div>
);

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AuthProvider>
      <CustomCursor />
      <AnimatePresence>
        {loading && <LoadingScreen />}
      </AnimatePresence>
      <Router>
        <AnimatedRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;
