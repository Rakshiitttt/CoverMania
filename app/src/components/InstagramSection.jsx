import { motion } from 'framer-motion';
import { Instagram, Heart, MessageCircle, Share2, CornerDownRight } from 'lucide-react';
import p1 from '../assets/product-1.jpg';
import p2 from '../assets/product-2.jpg';
import p3 from '../assets/product-4.jpg';
import l1 from '../assets/lifestyle-1.jpg';
import p7 from '../assets/product-7.jpg';
import p8 from '../assets/product-8.jpg';

const posts = [
    { user: "@softrebel_era", img: p1, likes: "1.2k", rot: -2 },
    { user: "@dripwatcher", img: l1, likes: "850", rot: 3 },
    { user: "@casey_vibe", img: p2, likes: "2.1k", rot: -1 },
    { user: "@rave_ready", img: p3, likes: "1.5k", rot: 2 },
    { user: "@minimal_aura", img: p7, likes: "3.4k", rot: -3 },
    { user: "@genz_armor", img: p8, likes: "920", rot: 1 },
];

const InstagramSection = () => {
    return (
        <section className="py-32 md:py-48 bg-brand-black overflow-hidden relative border-t-8 border-brand-black">

            {/* Background Kinetic Text */}
            <div className="absolute top-1/2 -translate-y-1/2 left-0 w-full opacity-5 pointer-events-none select-none overflow-hidden">
                <h2 className="text-[40rem] font-display font-black uppercase text-white leading-none rotate-[-10deg]">VIBE</h2>
            </div>

            <div className="container mx-auto px-6 mb-24 relative z-10">
                <div className="flex flex-col md:flex-row items-end justify-between gap-10">
                    <div className="space-y-4">
                        <span className="text-brand-pink font-display text-2xl uppercase italic tracking-[0.2em] flex items-center gap-2">
                            OUR COMMUNITY <div className="w-12 h-1 bg-brand-pink" />
                        </span>
                        <h2 className="text-8xl md:text-[12rem] font-display font-black text-brand-white uppercase tracking-tighter leading-none italic">
                            VIBE <span className="text-stroke">WITH US</span>
                        </h2>
                    </div>
                    <div className="md:text-right">
                        <p className="font-body font-bold text-brand-white/50 text-xl max-w-sm mb-6 italic leading-tight">
                            Tag <span className="text-brand-yellow">#COVERMANIADRIP</span> to be featured in our cultural archive.
                        </p>
                        <button className="flex items-center gap-3 bg-brand-white text-brand-black px-10 py-4 font-display text-2xl uppercase italic neo-border shadow-[8px_8px_0_#FF007A] hover:shadow-none transition-all">
                            <Instagram size={28} /> FOLLOW HUB
                        </button>
                    </div>
                </div>
            </div>

            {/* Infinite Horizontal Scroll */}
            <div className="flex gap-12 animate-marquee-fast py-10 relative z-10">
                {[...posts, ...posts].map((post, i) => (
                    <motion.div
                        key={i}
                        whileHover={{ scale: 1.05, rotate: 0, zIndex: 50 }}
                        style={{ rotate: post.rot }}
                        className="flex-shrink-0 w-80 lg:w-[450px] bg-brand-white p-6 lg:p-10 neo-border shadow-[12px_12px_0_black] rounded-sm group cursor-pointer"
                    >
                        {/* Polaroid Aspect */}
                        <div className="aspect-square neo-border overflow-hidden mb-8 relative bg-brand-black">
                            <img src={post.img} alt="UGC" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-90 group-hover:brightness-100" />

                            {/* Social Overlay Reveal */}
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-black to-transparent p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                                <div className="flex items-center justify-between text-white">
                                    <div className="flex gap-4">
                                        <Heart size={20} className="fill-brand-pink text-brand-pink" />
                                        <MessageCircle size={20} />
                                    </div>
                                    <Share2 size={20} />
                                </div>
                            </div>
                        </div>

                        {/* Polaroid Caption Area */}
                        <div className="flex flex-col gap-2">
                            <div className="flex items-center justify-between">
                                <span className="font-display text-3xl uppercase italic text-brand-black">{post.user}</span>
                                <div className="flex gap-1 opacity-20 group-hover:opacity-100 transition-opacity">
                                    <div className="w-4 h-4 bg-brand-pink neo-border rounded-full" />
                                    <div className="w-4 h-4 bg-brand-yellow neo-border rounded-full" />
                                </div>
                            </div>
                            <p className="font-body font-bold text-xs text-brand-black/40 uppercase tracking-widest italic flex items-center gap-2">
                                <CornerDownRight size={12} className="text-brand-teal" /> CAPTURED IN THE FIELD
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Bottom Marquee Divider */}
            <div className="mt-32 w-full py-6 bg-brand-pink border-y-4 border-brand-black overflow-hidden">
                <div className="flex animate-marquee-fast whitespace-nowrap gap-16 font-display uppercase text-brand-white text-5xl italic leading-none">
                    {[...Array(10)].map((_, i) => (
                        <div key={i} className="flex items-center gap-16">
                            <span>THE DRIP NEVER STOPS</span>
                            <Instagram size={40} />
                            <span className="text-stroke text-brand-black">COMMUNITY DRIVEN</span>
                            <span>★ ★ ★ ★ ★</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default InstagramSection;
