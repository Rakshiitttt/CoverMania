import { motion } from 'framer-motion';
import { Smartphone, ShieldCheck, Zap, X } from 'lucide-react';
import product1 from '../assets/product-1.jpg';

const DripTest = () => {
    return (
        <section className="py-32 md:py-48 bg-brand-white relative overflow-hidden border-y-8 border-brand-black">
            <div className="container mx-auto px-6">

                {/* Header Header */}
                <div className="text-center mb-24 space-y-6">
                    <span className="text-brand-pink font-display text-4xl uppercase italic tracking-widest">DRIP TEST [S23-404]</span>
                    <h2 className="text-8xl md:text-[14rem] font-display font-black uppercase text-brand-black leading-none">
                        NAKED VS <br /> <span className="text-stroke italic text-brand-pink">ARMORED</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 xl:gap-24 items-center">

                    {/* Naked Phone (Left) */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="relative p-10 md:p-20 bg-brand-black/5 neo-border-thick shadow-[10px_10px_0_black] flex flex-col items-center group cursor-not-allowed"
                    >
                        <Smartphone size={120} className="text-brand-black/10 mb-10 group-hover:rotate-12 transition-transform" />
                        <div className="space-y-4 text-center">
                            <h3 className="font-display text-6xl uppercase italic text-brand-black">NAKED CASE</h3>
                            <p className="font-body font-bold text-lg text-brand-black/50 italic max-w-xs mx-auto">
                                Standard glass protection. Shatters at first drop. Zero drip energy.
                            </p>
                            <div className="flex items-center justify-center gap-2 text-red-500 font-display text-2xl pt-6">
                                <X size={24} strokeWidth={3} /> VULNERABLE
                            </div>
                        </div>

                        {/* Visual Glitch Detail */}
                        <div className="absolute top-4 left-4 bg-brand-black text-white px-3 py-1 font-black text-[10px] animate-pulse">ERROR: SHATTER_LIMIT</div>
                    </motion.div>

                    {/* Armored Phone (Right) */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="relative p-10 md:p-20 bg-brand-yellow neo-border-thick shadow-[15px_15px_0_#FF007A] flex flex-col items-center group cursor-pointer"
                    >
                        <div className="w-full max-w-[300px] mb-10 transform-gpu group-hover:scale-110 transition-transform duration-700">
                            <img src={product1} alt="Armor Armor" className="w-full neo-border shadow-md" />
                        </div>
                        <div className="space-y-4 text-center">
                            <h3 className="font-display text-6xl uppercase italic text-brand-black">COVER ERA</h3>
                            <p className="font-body font-bold text-lg text-brand-black/70 italic max-w-xs mx-auto">
                                Military-grade PC/TPU armor. Lab-tested at 10ft. Maximum main character energy.
                            </p>
                            <div className="flex items-center justify-center gap-2 text-brand-pink font-display text-2xl pt-6">
                                <ShieldCheck size={24} strokeWidth={3} /> UNBREAKABLE
                            </div>
                        </div>

                        {/* High Vibe Badge */}
                        <div className="absolute -top-6 -right-6 bg-brand-pink text-white w-24 h-24 rounded-full flex items-center justify-center neo-border rotate-12 shadow-md animate-spin-slow">
                            <Zap size={32} />
                        </div>
                    </motion.div>

                </div>

                {/* Bottom Trust Line */}
                <div className="mt-32 pt-16 border-t-4 border-brand-black flex flex-wrap justify-center gap-10 md:gap-24 opacity-30 grayscale saturate-0 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
                    {["FORBES", "GQ", "HYPEBEAST", "COMPLEX", "TECHRADAR"].map(logo => (
                        <span key={logo} className="font-display text-4xl md:text-6xl uppercase italic text-brand-black">{logo}</span>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default DripTest;
