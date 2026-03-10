import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ShieldCheck, Zap, Activity, Award } from 'lucide-react';
import lifestyle from '../assets/lifestyle-1.jpg';
import product1 from '../assets/product-1.jpg';

const StatCounter = ({ value, label, color }) => (
    <div className="flex flex-col items-center lg:items-start group">
        <span className={`text-6xl md:text-8xl font-display font-black leading-none italic ${color}`}>
            {value}
        </span>
        <span className="font-display font-black text-brand-black uppercase text-xl leading-none mt-2 group-hover:text-brand-pink transition-colors">
            {label}
        </span>
    </div>
);

const LifestyleBanner = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const scaleImg = useTransform(scrollYProgress, [0, 1], [1.1, 1.3]);
    const xOverlap = useTransform(scrollYProgress, [0, 1], [0, 100]);
    const rotateOverlap = useTransform(scrollYProgress, [0, 1], [-5, 5]);

    return (
        <section ref={containerRef} className="py-32 xl:py-48 bg-brand-yellow overflow-hidden relative border-y-8 border-brand-black">

            {/* Background Texture Overlay */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-0">
                <div className="text-[20rem] font-display font-black text-brand-black/10 flex whitespace-nowrap italic leading-none absolute -top-10">
                    SURVIVAL OF THE DRIP ● SURVIVAL OF THE DRIP ●
                </div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-24 xl:gap-40">

                    {/* Visual Side - Glitchy/Editorial Overlap */}
                    <div className="relative">
                        <motion.div
                            style={{ rotate: -2 }}
                            className="relative z-10 neo-border-thick neo-shadow-xl overflow-hidden aspect-square md:aspect-[4/5] bg-brand-black"
                        >
                            {/* Placeholder for Looping Video/GIF of Drop Test */}
                            <motion.img
                                style={{ scale: scaleImg }}
                                src={lifestyle}
                                alt="Drop Test Simulation"
                                className="w-full h-full object-cover opacity-80"
                            />

                            {/* In-Video Overlay */}
                            <div className="absolute top-6 left-6 flex items-center gap-2 bg-red-600 text-white px-3 py-1 font-black text-xs animate-pulse">
                                <div className="w-2 h-2 bg-white rounded-full" /> REC: 4K HIGH-FS
                            </div>

                            <div className="absolute bottom-10 left-10 text-white font-display text-7xl md:text-9xl italic uppercase leading-[0.8] mix-blend-difference">
                                DRIP <br /> <span className="text-brand-yellow">OR DIE</span>
                            </div>
                        </motion.div>

                        {/* Overlapping Phone Armor Image */}
                        <motion.div
                            style={{ x: xOverlap, rotate: rotateOverlap }}
                            className="absolute -bottom-10 -right-10 md:-bottom-20 md:-right-20 w-[60%] z-20 neo-border-thick neo-shadow-xl hidden md:block aspect-square overflow-hidden bg-brand-white"
                        >
                            <img src={product1} alt="Armor Close-up" className="w-full h-full object-cover" />
                            <div className="absolute inset-0 border-r-8 border-brand-pink/50 animate-pulse" />
                        </motion.div>

                        {/* Interactive "PROOF" Badge */}
                        <motion.div
                            whileHover={{ scale: 1.2, rotate: 15 }}
                            className="absolute -top-12 -left-12 bg-brand-pink text-white w-32 h-32 md:w-48 md:h-48 flex flex-col items-center justify-center neo-border rounded-full rotate-[-12deg] z-30 shadow-[10px_10px_0_black]"
                        >
                            <ShieldCheck size={48} className="mb-2" />
                            <span className="font-display font-black text-xl uppercase italic leading-none">LAB <br /> TESTED</span>
                        </motion.div>
                    </div>

                    {/* Content Side */}
                    <div className="space-y-12 text-center lg:text-left">
                        <div className="space-y-4">
                            <motion.span
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                className="inline-block bg-brand-black text-brand-yellow px-6 py-2 neo-border font-display text-2xl uppercase italic"
                            >
                                NOT JUST A CASE
                            </motion.span>

                            <h2 className="text-7xl md:text-[10rem] font-display font-black uppercase tracking-tighter leading-[0.85] text-brand-black">
                                BORN TO <br />
                                <span className="text-stroke italic">SURVIVE</span>
                            </h2>
                        </div>

                        <p className="text-xl md:text-2xl font-body font-bold text-brand-black/70 max-w-xl leading-snug italic">
                            We don't sell cheap plastic. We build shock-absorbing armor for your digital life. Drop-tested from 10ft at every rager.
                        </p>

                        {/* Scrolling Stat Counters */}
                        <div className="grid grid-cols-2 gap-10 border-t-4 border-brand-black pt-10">
                            <StatCounter value="10k+" label="Drops Survived" color="text-brand-pink" />
                            <StatCounter value="200+" label="Festivals" color="text-brand-teal" />
                            <StatCounter value="4.9★" label="Avg Rating" color="text-brand-pink" />
                            <StatCounter value="0%" label="Damaged" color="text-brand-teal" />
                        </div>

                        <div className="pt-6">
                            <motion.button
                                whileHover={{ scale: 1.05, x: 8, y: 8 }}
                                className="bg-brand-black text-brand-white px-14 py-7 font-display text-3xl uppercase italic neo-border shadow-[12px_12px_0_#FF007A] hover:shadow-none transition-all group flex items-center justify-center lg:justify-start gap-4 mx-auto lg:mx-0"
                            >
                                SEE THE PROOF
                                <Zap className="group-hover:text-brand-yellow group-hover:animate-bounce transition-colors" />
                            </motion.button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Accent */}
            <div className="absolute bottom-0 left-0 w-full h-8 bg-brand-black overflow-hidden flex whitespace-nowrap gap-10">
                {[...Array(20)].map((_, i) => (
                    <span key={i} className="text-brand-yellow font-black text-xs uppercase italic flex items-center gap-2">
                        HIGH PERFORMANCE ARMOR <Zap size={10} />
                    </span>
                ))}
            </div>
        </section>
    );
};

export default LifestyleBanner;
