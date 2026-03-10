import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Lock, Mail, ArrowRight } from 'lucide-react';

const AdminLogin = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await login(email, password);
            navigate('/admin');
        } catch (err) {
            setError('Invalid email or password');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-brand-yellow flex items-center justify-center p-6">
            <div className="bg-white w-full max-w-md p-10 neo-border-thick neo-shadow-xl">
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-black uppercase tracking-tighter italic">ADMIN LOGIN</h1>
                    <p className="font-bold text-black/50 uppercase text-xs tracking-widest mt-2">Authorization Required</p>
                </div>

                {error && (
                    <div className="bg-red-500 text-white p-4 neo-border font-black text-sm mb-6 animate-shake">
                        ⚠ {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="block font-black uppercase text-xs">Email Address</label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-black/50" size={18} />
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-[#F0F2F5] neo-border px-12 py-4 font-bold focus:bg-white focus:shadow-[4px_4px_0_#39C8CE] transition-all outline-none"
                                placeholder="name@company.com"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="block font-black uppercase text-xs">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-black/50" size={18} />
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-[#F0F2F5] neo-border px-12 py-4 font-bold focus:bg-white focus:shadow-[4px_4px_0_#F2618A] transition-all outline-none"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-brand-black text-white p-5 font-black uppercase text-xl neo-border shadow-[8px_8px_0_#39C8CE] flex items-center justify-center gap-3 hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all disabled:opacity-50"
                    >
                        {loading ? 'AUTHENTICATING...' : 'ENTER HUB'}
                        <ArrowRight size={24} />
                    </button>
                </form>

                <p className="text-center mt-10 text-xs font-bold text-black/30 uppercase">
                    Protected by CoverMania Core Security
                </p>
            </div>
        </div>
    );
};

export default AdminLogin;
