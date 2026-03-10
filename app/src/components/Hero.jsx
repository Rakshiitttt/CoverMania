import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import heroCase from '../assets/hero-case.png';
import planet from '../assets/product-3.jpg';

const Hero = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    const rotateX = useTransform(scrollYProgress, [0, 1], [0, -25]);
    const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
    const xMove = useTransform(scrollYProgress, [0, 1], [100, -100]);

    const titleWords = "THE COVER ERA".split(" ");

    return (
        <section ref={containerRef} className="relative min-h-screen pt-32 pb-20 overflow-hidden bg-brand-white">

            {/* High-Energy Kinetic Background */}
            <div className="absolute inset-0 z-0 select-none pointer-events-none opacity-20">
                <motion.div
                    style={{ x: xMove }}
                    className="absolute top-[30%] left-[-10%] text-[25rem] font-display font-black text-brand-black/10 flex whitespace-nowrap italic leading-none"
                >
                    SURVIVE THE DROP ● SURVIVE THE DROP ● SURVIVE THE DROP
                </motion.div>

                {/* Background Video Simulator / Gradient Orbit */}
                <motion.div
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100vw] h-[100vw] rounded-full bg-gradient-to-r from-brand-pink/5 via-brand-yellow/5 to-brand-teal/5 blur-[120px]"
                />
            </div>

            <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center relative z-10 min-h-[70vh]">

                {/* Content Side: Interactive Glitch Typography */}
                <div className="text-center lg:text-left order-2 lg:order-1 pt-10">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="inline-flex items-center gap-4 bg-brand-yellow px-6 py-2 border-2 border-black font-black uppercase text-sm italic mb-10 shadow-[6px_6px_0_black] animate-glitch"
                    >
                        ⚡ NEW DROP LIVE: "REBEL ERA"
                    </motion.div>

                    <div className="flex flex-col mb-10 overflow-hidden">
                        {titleWords.map((word, i) => (
                            <motion.h1
                                key={i}
                                initial={{ y: 200, skewY: 10, opacity: 0 }}
                                animate={{ y: 0, skewY: 0, opacity: 1 }}
                                transition={{ duration: 1.2, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                                className={`text-[6rem] md:text-[11rem] font-display font-black leading-[0.85] uppercase tracking-tighter ${word === "COVER" ? 'text-brand-pink' : 'text-brand-black'
                                    }`}
                            >
                                {word}
                            </motion.h1>
                        ))}
                    </div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                        className="text-xl md:text-2xl font-accent font-bold text-brand-black/70 max-w-lg mb-16 mx-auto lg:mx-0 leading-snug italic"
                    >
                        Not just plastic. Armor for your sanity. <br />
                        Built for festivals, beach drops, and the Main Character life.
                    </motion.p>

                    <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
                        <motion.button
                            whileHover={{ scale: 1.05, x: 5, y: 5 }}
                            className="bg-brand-black text-brand-yellow px-14 py-7 font-display text-2xl uppercase italic border-2 border-black shadow-[10px_10px_0_#CCFF00] hover:shadow-none transition-all"
                        >
                            SHOP DROPS →
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.05, x: 5, y: 5 }}
                            className="bg-brand-pink text-brand-white px-14 py-7 font-display text-2xl uppercase italic border-2 border-black shadow-[10px_10px_0_black] hover:shadow-none transition-all"
                        >
                            THE CULTURE
                        </motion.button>
                    </div>
                </div>

                {/* Product Side: 3D Rotating Phone Simulation */}
                <div className="relative flex items-center justify-center order-1 lg:order-2">
                    <motion.div
                        initial={{ opacity: 0, rotate: -45, scale: 0.5 }}
                        animate={{ opacity: 1, rotate: 0, scale: 1 }}
                        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                        style={{ rotateX, scale }}
                        className="relative z-10 w-full max-w-[450px] md:max-w-[650px]"
                    >
                        {/* 3D Simulation Frame */}
                        <motion.div
                            animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                            className="drop-shadow-[60px_60px_0_rgba(255,0,122,0.1)] relative"
                        >
                            <img
                                src={heroCase}
                                alt="Drip Check"
                                className="w-full h-auto object-contain z-20"
                            />

                            {/* Floating "VIBE CHECK" Detail Card */}
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                                className="absolute -top-10 -right-10 w-40 h-40 md:w-56 md:h-56 bg-brand-yellow text-brand-black flex items-center justify-center rounded-full border-4 border-black shadow-2xl z-30 overflow-hidden"
                            >
                                <div className="text-center font-display text-xl uppercase leading-none italic animate-pulse">
                                    DRIP <br /> TESTED <br /> ★ ★ ★
                                </div>
                                <div className="absolute inset-2 border-2 border-dashed border-black/20 rounded-full" />
                            </motion.div>
                        </motion.div>
                    </motion.div>

                    {/* Visual Gravity Elements */}
                    <div className="absolute inset-0 pointer-events-none opacity-20">
                        <div className="absolute top-0 right-1/4 w-32 h-32 bg-brand-pink blur-[80px]" />
                        <div className="absolute bottom-0 left-1/4 w-32 h-32 bg-brand-teal blur-[80px]" />
                    </div>
                </div>
            </div>

            {/* Faster, Neon Marquee */}
            <div className="absolute bottom-0 w-full border-t border-b-4 border-black py-4 bg-brand-yellow overflow-hidden z-20">
                <div className="flex animate-marquee-fast whitespace-nowrap gap-16 font-display uppercase text-brand-black text-4xl lg:text-7xl italic leading-none">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="flex items-center gap-16">
                            <span>SURVIVE THE NIGHT</span>
                            <span className="text-brand-pink text-8xl">★</span>
                            <span className="text-stroke">MAIN CHARACTER ENERGY</span>
                            <span className="text-brand-pink text-8xl">★</span>
                            <span>DROP PROOF</span>
                            <span className="text-brand-pink text-8xl">★</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Hero;
