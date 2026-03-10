import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, ShoppingBag, PlusCircle, LogOut, Package } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const AdminLayout = () => {
    const { logout, user } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/admin/login');
    };

    const menuItems = [
        { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard size={20} /> },
        { name: 'Products', path: '/admin/products', icon: <Package size={20} /> },
        { name: 'Add Product', path: '/admin/products/new', icon: <PlusCircle size={20} /> },
    ];

    return (
        <div className="flex min-h-screen bg-[#F0F2F5]">
            {/* Sidebar */}
            <aside className="w-64 bg-brand-black text-white flex flex-col fixed inset-y-0 shadow-2xl">
                <div className="p-8 border-b border-white/10">
                    <h1 className="text-2xl font-black italic tracking-tighter text-brand-teal">ADMIN HUB</h1>
                </div>

                <nav className="flex-1 p-4 space-y-2 mt-4">
                    {menuItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center gap-4 px-4 py-3 rounded-lg font-bold transition-all ${location.pathname === item.path
                                    ? 'bg-brand-pink text-white shadow-[4px_4px_0_white]'
                                    : 'hover:bg-white/5'
                                }`}
                        >
                            {item.icon}
                            <span>{item.name}</span>
                        </Link>
                    ))}
                </nav>

                <div className="p-4 border-t border-white/10">
                    <div className="flex items-center gap-3 p-4 bg-white/5 rounded-lg mb-4">
                        <div className="w-10 h-10 rounded-full bg-brand-yellow flex items-center justify-center text-black font-black">
                            {user?.name?.[0]}
                        </div>
                        <div className="overflow-hidden">
                            <p className="font-black text-sm truncate">{user?.name}</p>
                            <p className="text-xs text-white/50 truncate">{user?.email}</p>
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-4 px-4 py-3 w-full rounded-lg font-bold hover:bg-red-500/20 text-red-400 transition-all"
                    >
                        <LogOut size={20} />
                        <span>Sign Out</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-64 p-10">
                <Outlet />
            </main>
        </div>
    );
};

export default AdminLayout;
