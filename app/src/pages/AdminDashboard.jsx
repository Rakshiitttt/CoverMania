import { useState, useEffect } from 'react';
import { Package, TrendingUp, AlertCircle, DollarSign, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        totalProducts: 0,
        lowStock: 0,
        totalSales: "$12,450", // Mock
        recentProducts: []
    });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await api.get('/products');
                const products = res.data;
                const lowStock = products.filter(p => p.stockQuantity < 5).length;
                setStats(prev => ({
                    ...prev,
                    totalProducts: products.length,
                    lowStock,
                    recentProducts: products.slice(0, 5)
                }));
            } catch (err) {
                console.error(err);
            }
        };
        fetchStats();
    }, []);

    const cards = [
        { title: 'Total Products', value: stats.totalProducts, icon: <Package />, color: 'bg-brand-teal' },
        { title: 'Total Sales', value: stats.totalSales, icon: <DollarSign />, color: 'bg-brand-pink' },
        { title: 'New Orders', value: '48', icon: <TrendingUp />, color: 'bg-brand-yellow text-black' },
        { title: 'Low Stock', value: stats.lowStock, icon: <AlertCircle />, color: 'bg-red-500' },
    ];

    return (
        <div className="space-y-10">
            <header className="flex justify-between items-center">
                <div>
                    <h1 className="text-4xl font-black uppercase tracking-tighter">Overview</h1>
                    <p className="text-black/50 font-bold">Welcome back to the command center.</p>
                </div>
                <Link to="/admin/products/new" className="bg-brand-black text-white px-8 py-4 font-black flex items-center gap-2 neo-border shadow-[4px_4px_0_#39C8CE] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
                    <Plus size={20} /> ADD PRODUCT
                </Link>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {cards.map((card, i) => (
                    <div key={i} className={`${card.color} text-white p-8 neo-border shadow-[8px_8px_0_black]`}>
                        <div className="flex justify-between items-start mb-4">
                            <span className="p-3 bg-white/20 rounded-lg">{card.icon}</span>
                        </div>
                        <h3 className="text-sm font-black uppercase tracking-widest opacity-80">{card.title}</h3>
                        <p className="text-5xl font-black mt-2 italic">{card.value}</p>
                    </div>
                ))}
            </div>

            {/* Bottom Section */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
                {/* Recent Products */}
                <div className="bg-white p-8 neo-border-thick neo-shadow-xl">
                    <h2 className="text-2xl font-black uppercase mb-6 flex items-center gap-2">
                        <Plus size={24} className="text-brand-pink" /> Recent Additions
                    </h2>
                    <div className="divide-y divide-black/5">
                        {stats.recentProducts.map(product => (
                            <div key={product.id} className="py-4 flex items-center justify-between group cursor-pointer hover:bg-black/5 px-2 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-black/5 neo-border overflow-hidden">
                                        {product.featuredImage && <img src={product.featuredImage} alt="" className="w-full h-full object-cover" />}
                                    </div>
                                    <div>
                                        <p className="font-black uppercase text-sm">{product.name}</p>
                                        <p className="text-xs font-bold text-black/50">{product.sku}</p>
                                    </div>
                                </div>
                                <span className="font-black text-brand-pink">${product.regularPrice}</span>
                            </div>
                        ))}
                    </div>
                    <Link to="/admin/products" className="block text-center mt-6 font-black uppercase text-sm underline hover:text-brand-teal transition-colors">
                        View All Products
                    </Link>
                </div>

                {/* Sales Chart Mockup */}
                <div className="bg-brand-black text-white p-8 neo-border shadow-[12px_12px_0_#F2618A]">
                    <h2 className="text-2xl font-black uppercase mb-6">Sales Velocity</h2>
                    <div className="h-60 flex items-end gap-2">
                        {[40, 70, 45, 90, 65, 85, 100].map((h, i) => (
                            <div key={i} className="flex-1 bg-brand-teal neo-border border-white/20 group relative" style={{ height: `${h}%` }}>
                                <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white text-black px-2 py-1 text-xs font-black opacity-0 group-hover:opacity-100 transition-opacity">
                                    ${h * 15}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
