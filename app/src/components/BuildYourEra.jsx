import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Smartphone, Palette, Check, ArrowRight } from 'lucide-react';

const COLORS = [
    { name: "HOT PINK", hex: "#FF007A" },
    { name: "ELECTRIC YELLOW", hex: "#CCFF00" },
    { name: "NEON TEAL", hex: "#39C8CE" },
    { name: "MATTE BLACK", hex: "#050505" },
    { name: "PURE GHOST", hex: "#FFFFFF" }
];

const DESIGNS = [
    { name: "FLORAL DRIP", slug: "floral" },
    { name: "ABSTRACT VIBE", slug: "abstract" },
    { name: "RADICAL CORE", slug: "radical" }
];

const BuildYourEra = () => {
    const [selectedColor, setSelectedColor] = useState(COLORS[0]);
    const [selectedDesign, setSelectedDesign] = useState(DESIGNS[0]);

    return (
        <section className="py-32 xl:py-48 bg-brand-black overflow-hidden relative border-y-8 border-brand-yellow">
            <div className="container mx-auto px-6">

                <div className="flex flex-col xl:flex-row items-center gap-24 xl:gap-40">

                    {/* Visual Configurator Preview */}
                    <div className="flex-1 w-full max-w-2xl relative">
                        <motion.div
                            initial={{ rotate: -5 }}
                            animate={{ rotate: 5 }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                            className="relative z-10 aspect-[4/5] bg-brand-white p-2 neo-border-thick shadow-[20px_20px_0_#FF007A]"
                        >
                            {/* Virtual Phone Case Preview */}
                            <div
                                className="w-full h-full relative overflow-hidden flex items-center justify-center neo-border"
                                style={{ backgroundColor: selectedColor.hex }}
                            >
                                <div className="absolute inset-0 opacity-20 pointer-events-none select-none overflow-hidden">
                                    <h2 className="text-[10rem] font-display font-black uppercase text-brand-black leading-none rotate-[-45deg] opacity-10">THE ERA</h2>
                                </div>

                                {/* Interactive Design Overlay (Simulated) */}
                                <motion.div
                                    key={selectedDesign.name + selectedColor.name}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="relative z-20 w-[80%] aspect-[3/5] bg-brand-white/10 neo-border border-white/20 p-8 flex flex-col items-center justify-center text-center backdrop-blur-md"
                                >
                                    <Smartphone size={80} className="text-white/30 mb-8" />
                                    <h3 className="font-display text-4xl uppercase italic text-white">{selectedDesign.name}</h3>
                                </motion.div>
                            </div>
                        </motion.div>

                        {/* Side Decorations */}
                        <div className="absolute -top-10 -left-10 w-24 h-24 bg-brand-yellow rounded-full neo-border animate-bounce" />
                    </div>

                    {/* Controls Side */}
                    <div className="flex-1 space-y-12">
                        <div className="space-y-4">
                            <span className="text-brand-pink font-display text-4xl uppercase italic tracking-widest">PERSONALIZATION HUB</span>
                            <h2 className="text-7xl md:text-[10rem] font-display font-black text-brand-white uppercase tracking-tighter leading-none italic">
                                BUILD YOUR <span className="text-stroke">ERA</span>
                            </h2>
                        </div>

                        <div className="space-y-10">
                            {/* Color Picker */}
                            <div className="space-y-6">
                                <h4 className="font-display text-3xl uppercase italic text-brand-white/40 flex items-center gap-3">
                                    SELECT COLOR <Palette className="text-brand-yellow" />
                                </h4>
                                <div className="flex flex-wrap gap-4">
                                    {COLORS.map(color => (
                                        <button
                                            key={color.name}
                                            onClick={() => setSelectedColor(color)}
                                            className={`w-14 h-14 rounded-full neo-border transition-all flex items-center justify-center ${selectedColor.name === color.name ? 'scale-125 border-brand-white border-4' : 'opacity-50 hover:opacity-100'}`}
                                            style={{ backgroundColor: color.hex }}
                                        >
                                            {selectedColor.name === color.name && <Check size={20} className={color.name === 'PURE GHOST' ? 'text-black' : 'text-white'} />}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Design Picker */}
                            <div className="space-y-6">
                                <h4 className="font-display text-3xl uppercase italic text-brand-white/40">CHOOSE VIBE</h4>
                                <div className="flex flex-col gap-4">
                                    {DESIGNS.map(design => (
                                        <button
                                            key={design.name}
                                            onClick={() => setSelectedDesign(design)}
                                            className={`w-full text-left p-6 neo-border font-display text-4xl uppercase italic transition-all ${selectedDesign.name === design.name ? 'bg-brand-yellow text-brand-black shadow-[8px_8px_0_#FF007A]' : 'bg-brand-white/5 text-brand-white/30 hover:bg-brand-white/10'}`}
                                        >
                                            {design.name}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="pt-8">
                            <button className="w-full bg-brand-pink text-brand-white p-8 font-display text-4xl uppercase italic neo-border shadow-[12px_12px_0_#CCFF00] hover:shadow-none transition-all flex items-center justify-center gap-6 group">
                                CRAFT THIS DROP
                                <ArrowRight size={40} className="group-hover:translate-x-4 transition-all" />
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default BuildYourEra;
