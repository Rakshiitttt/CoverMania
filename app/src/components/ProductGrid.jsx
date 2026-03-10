import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Plus, ShoppingCart, Filter, Bell, Timer } from 'lucide-react';
import api from '../api/axios';

const categories = ["ALL", "FLORAL", "ABSTRACT", "MINIMAL", "HEARTS"];

const ProductCard = ({ product, i }) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = (mouseX / width) - 0.5;
        const yPct = (mouseY / height) - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (i % 4) * 0.1 }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="group relative bg-brand-white neo-border shadow-[8px_8px_0_black] hover:shadow-none hover:translate-x-2 hover:translate-y-2 transition-all p-4 cursor-pointer"
        >
            {/* Animated New Drop Badge */}
            {product.isFeatured && (
                <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="absolute -top-4 -left-4 z-40 bg-brand-pink text-white px-4 py-2 font-display text-lg uppercase italic border-2 border-black rotate-[-12deg]"
                >
                    NEW DROP
                </motion.div>
            )}

            {/* Multimedia Frame */}
            <div className="relative aspect-[3/4] overflow-hidden neo-border bg-[#F5F5F5]">
                <img
                    src={product.featuredImage}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />

                {/* Quick Add Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-400 z-30">
                    <button className="w-full bg-brand-yellow text-brand-black p-4 font-display text-xl uppercase italic border-2 border-black shadow-[4px_4px_0_black] flex items-center justify-center gap-3">
                        <ShoppingCart size={20} /> QUICK COP
                    </button>
                </div>

                {/* Stock Alert */}
                {product.stockQuantity < 10 && (
                    <div className="absolute top-2 right-2 bg-brand-black text-brand-white px-2 py-1 text-[10px] font-black uppercase flex items-center gap-1">
                        <Timer size={10} /> ONLY {product.stockQuantity} LEFT
                    </div>
                )}
            </div>

            {/* Info Block */}
            <div className="mt-6 flex justify-between items-start">
                <div className="space-y-1">
                    <h3 className="font-display text-3xl uppercase leading-none truncate max-w-[150px]">
                        {product.name}
                    </h3>
                    <p className="text-brand-black/50 font-black uppercase text-[10px] tracking-widest italic flex items-center gap-1">
                        <span className="w-2 h-2 bg-brand-teal rounded-full" /> {product.category?.name || 'GEN Z ERA'}
                    </p>
                </div>
                <div className="text-right">
                    <span className="font-display text-2xl text-brand-pink italic leading-none">${product.regularPrice}</span>
                    <p className="text-[10px] font-black uppercase text-brand-black/30">LTD PREVIEW</p>
                </div>
            </div>
        </motion.div>
    );
};

const ComingSoonCard = () => (
    <div className="relative aspect-[3/4] neo-border border-dashed border-brand-black/20 p-8 flex flex-col items-center justify-center group opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all bg-brand-black/5">
        <Bell size={48} className="text-brand-black/20 mb-4 animate-bounce" />
        <h3 className="font-display text-4xl uppercase italic text-center leading-none">COMING <br /> SOON</h3>
        <p className="font-black uppercase text-[10px] tracking-widest mt-4">Be the first to hear.</p>
        <button className="mt-6 font-black uppercase text-xs underline underline-offset-4">NOTIFY ME +</button>
    </div>
);

const ProductGrid = () => {
    const [products, setProducts] = useState([]);
    const [filter, setFilter] = useState("ALL");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await api.get('/products?status=PUBLISHED');
                setProducts(res.data);
            } catch (err) {
                console.error('Error fetching drops:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    const filtered = filter === "ALL" ? products : products.filter(p => p.category?.slug === filter.toLowerCase());

    return (
        <section id="shop" className="py-32 px-6 bg-brand-white relative">

            {/* Background Texture Detail */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-pink/5 blur-[120px] pointer-events-none" />

            <div className="container mx-auto">
                {/* Header & Filters */}
                <div className="flex flex-col xl:flex-row items-end justify-between mb-24 gap-12 border-b-4 border-black pb-12">
                    <div className="space-y-4">
                        <span className="text-brand-pink font-display text-2xl uppercase italic tracking-widest">DRIP OR DROUGHT?</span>
                        <h2 className="text-7xl md:text-[10rem] font-display font-black uppercase tracking-tighter text-brand-black leading-none">
                            THE <span className="italic text-stroke">DROPS</span>
                        </h2>
                    </div>

                    <div className="flex flex-wrap gap-4 overflow-x-auto pb-4 lg:pb-0">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`px-10 py-5 font-display text-2xl uppercase italic border-2 border-black transition-all ${filter === cat ? 'bg-brand-black text-brand-white' : 'bg-transparent text-brand-black hover:bg-brand-yellow'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {loading ? (
                    <div className="py-20 text-center font-display text-9xl uppercase italic text-brand-black/10 animate-pulse">LOADING...</div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
                        {filtered.map((product, i) => (
                            <ProductCard key={product.id} product={product} i={i} />
                        ))}
                        {[...Array(2)].map((_, i) => (
                            <ComingSoonCard key={i} />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

export default ProductGrid;
