import { motion } from 'framer-motion';
import { Palette, ArrowRight } from 'lucide-react';
import p1 from '../assets/product-1.jpg';
import p2 from '../assets/product-2.jpg';
import p4 from '../assets/product-4.jpg';
import p7 from '../assets/product-7.jpg';

const eras = [
    { title: "FLORAL", desc: "Garden-core aesthetics for the soft rebel", image: p1, color: "text-brand-pink" },
    { title: "ABSTRACT", desc: "Chaotic patterns for the overthinker", image: p2, color: "text-brand-teal" },
    { title: "HEARTS", desc: "Core-core vibes for the romantic soul", image: p4, color: "text-brand-yellow" },
    { title: "MINIMAL", desc: "Clean lines for the quiet luxury seeker", image: p7, color: "text-brand-white" },
];

const TrendingCollections = () => {
    return (
        <section className="py-32 md:py-48 bg-brand-black relative overflow-hidden border-y-8 border-brand-yellow">
            <div className="container mx-auto px-6">

                {/* Header Section */}
                <div className="flex flex-col xl:flex-row items-end justify-between mb-24 gap-12">
                    <div className="space-y-4">
                        <span className="text-brand-yellow font-display text-2xl uppercase italic tracking-[0.2em]">IDENTIFY YOURSELF</span>
                        <h2 className="text-8xl md:text-[12rem] font-display font-black text-brand-white uppercase tracking-tighter leading-none">
                            SHOP BY <span className="text-brand-pink italic">ERA</span>
                        </h2>
                    </div>
                    <div className="max-w-md text-right hidden xl:block">
                        <p className="text-brand-white/50 font-body font-bold text-lg leading-snug italic">
                            Every drop tells a story. Choose the era that defines your current frequency.
                        </p>
                    </div>
                </div>

                {/* Era Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
                    {eras.map((era, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.8 }}
                            className="group cursor-pointer flex flex-col h-full"
                        >
                            {/* Full-Bleed Image Container */}
                            <div className="relative flex-1 aspect-[4/6] overflow-hidden neo-border border-brand-white/10 mb-8 bg-brand-white/5 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                                <img
                                    src={era.image}
                                    alt={era.title}
                                    className="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-105 transition-all duration-1000 ease-out"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-100 group-hover:opacity-0 transition-opacity duration-700" />

                                {/* Hover Reveal Interaction */}
                                <div className="absolute inset-0 flex items-center justify-center translate-y-20 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                                    <div className="bg-brand-white text-brand-black w-20 h-20 rounded-full flex items-center justify-center neo-border">
                                        <ArrowRight size={32} className="-rotate-45" />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <h3 className={`text-5xl font-display font-black uppercase italic italic leading-none transition-colors ${era.color}`}>
                                    {era.title}
                                </h3>
                                <p className="font-body font-bold text-brand-white/60 text-sm italic pr-6 group-hover:text-brand-white transition-colors">
                                    {era.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}

                    {/* 5th Card: CUSTOM ERA */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="group cursor-pointer flex flex-col h-full"
                    >
                        <div className="relative flex-1 aspect-[4/6] overflow-hidden neo-border-thick border-brand-pink bg-brand-pink p-8 flex flex-col items-center justify-center text-center shadow-[10px_10px_0_black]">
                            <Palette size={64} className="text-white mb-6 group-hover:rotate-12 transition-transform duration-500" />
                            <h3 className="text-5xl font-display font-black text-brand-black uppercase italic leading-none mb-4">
                                CUSTOM <br /> ERA
                            </h3>
                            <p className="font-display text-xl uppercase italic text-brand-black/70 mb-8">
                                Your Mind, <br /> Our Armor.
                            </p>
                            <button className="bg-brand-black text-brand-white px-6 py-3 font-display uppercase italic text-xl neo-border">
                                START BUILD
                            </button>

                            {/* Floating Details */}
                            <div className="absolute top-4 right-4 animate-spin-slow">
                                <div className="w-12 h-12 neo-border border-white/20 rotate-45" />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Background Texture Blur */}
            <div className="absolute bottom-0 left-0 w-full h-[60%] bg-gradient-to-t from-brand-pink/5 to-transparent pointer-events-none" />
        </section>
    );
};

export default TrendingCollections;
