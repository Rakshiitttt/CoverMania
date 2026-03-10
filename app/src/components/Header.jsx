import { useState, useEffect } from 'react';
import { ShoppingBag, Star, Menu, X, Orbit } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../assets/logo.png';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: "The Drop", path: "#" },
        { name: "The Lab", path: "#" },
        { name: "Culture", path: "#" },
        { name: "Mission", path: "#" }
    ];

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className={`fixed top-0 left-0 right-0 z-[500] transition-all duration-700 ${isScrolled ? 'py-3 glass-nav' : 'py-6 px-4 bg-transparent'
                }`}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">

                {/* Brand Identity */}
                <div className="flex items-center gap-10">
                    <a href="/" className="group relative z-[100]">
                        <motion.div
                            whileHover={{ rotate: 3, scale: 1.1 }}
                            className="p-1 neo-border bg-white shadow-sm transition-all"
                        >
                            <img src={logo} alt="CoverMania" className="h-10 lg:h-12 w-auto" />
                        </motion.div>
                    </a>

                    {/* Desktop Navigation - Slab Vibe */}
                    <nav className="hidden lg:flex items-center gap-12">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.path}
                                className="font-display text-lg uppercase tracking-widest text-brand-black hover:text-brand-pink transition-colors relative group"
                            >
                                {link.name}
                                <span className="absolute -bottom-1 left-0 w-0 h-1 bg-brand-pink group-hover:w-full transition-all duration-300" />
                            </a>
                        ))}
                    </nav>
                </div>

                {/* Right Actions */}
                <div className="flex items-center gap-3">
                    <motion.button
                        whileHover={{ scale: 1.1, rotate: 12 }}
                        className="hidden md:flex items-center justify-center p-3 bg-brand-yellow neo-border shadow-sm group"
                    >
                        <Orbit size={20} className="group-hover:animate-spin" />
                    </motion.button>

                    <motion.button
                        whileHover={{ y: -2 }}
                        className="flex items-center gap-4 bg-brand-pink text-white px-6 py-3 neo-border shadow-md"
                    >
                        <span className="font-display text-lg uppercase tracking-tight">CART</span>
                        <div className="bg-brand-black text-white px-2 py-0.5 text-xs font-black">2</div>
                    </motion.button>

                    {/* Mobile Toggle */}
                    <button
                        className="lg:hidden p-3 bg-brand-black text-white neo-border"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Cultural Overlay Menu */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed inset-0 bg-brand-yellow z-[400] overflow-hidden flex flex-col p-10 justify-center"
                    >
                        {/* Background Overlay Text */}
                        <div className="absolute inset-0 opacity-5 pointer-events-none select-none flex items-center justify-center">
                            <h2 className="text-[30rem] font-display font-black leading-none text-brand-black rotate-[-20deg]">CM</h2>
                        </div>

                        <nav className="relative z-10 flex flex-col gap-10">
                            {navLinks.map((link, i) => (
                                <motion.a
                                    key={link.name}
                                    initial={{ x: 100, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: i * 0.1 }}
                                    href={link.path}
                                    onClick={() => setIsMenuOpen(false)}
                                    className="text-7xl font-display font-black uppercase text-brand-black hover:text-brand-pink italic transition-all"
                                >
                                    {link.name}
                                </motion.a>
                            ))}
                        </nav>

                        <div className="absolute bottom-20 left-10">
                            <p className="font-display text-2xl uppercase italic text-brand-black">Join the 40k+ Drip Collectors</p>
                            <div className="flex gap-4 mt-4">
                                <div className="w-10 h-10 bg-brand-black rounded-full" />
                                <div className="w-10 h-10 bg-brand-pink rounded-full" />
                                <div className="w-10 h-10 bg-brand-white neo-border rounded-full" />
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
};

export default Header;
