import { Instagram, Twitter, Youtube, Send, CreditCard, Apple, Wallet, Zap } from 'lucide-react';
import footerLogo from '../assets/logo.png';

const Footer = () => {
    return (
        <footer className="bg-brand-black text-brand-white pt-40 pb-20 px-6 relative overflow-hidden border-t-8 border-brand-yellow">

            {/* Background Texture Blur */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-brand-pink rounded-full blur-[150px]" />
            </div>

            <div className="container mx-auto relative z-10">
                {/* Newsletter Hero Section */}
                <div className="flex flex-col xl:flex-row items-center justify-between gap-16 mb-40 border-b-8 border-brand-white/10 pb-24">
                    <div className="max-w-xl text-center xl:text-left space-y-6">
                        <h2 className="text-6xl md:text-8xl font-display font-black uppercase italic leading-none tracking-tighter">
                            GET THE DROP <br /> <span className="text-brand-yellow">BEFORE ANYONE</span>
                        </h2>
                        <p className="font-body font-bold text-xl text-brand-white/50 italic leading-snug">
                            Join <span className="text-brand-pink">40,000+ drip collectors</span> and get early access to limited edition drops.
                            No spam, only pure Main Character energy.
                        </p>
                    </div>

                    <div className="w-full max-w-2xl relative group">
                        <div className="flex flex-col sm:flex-row gap-4 sm:gap-0 bg-brand-white/5 neo-border-thick p-2 group-focus-within:bg-brand-white transition-all">
                            <input
                                type="email"
                                placeholder="YOUR@EMAIL.COM"
                                className="flex-1 bg-transparent px-8 py-6 font-display text-4xl uppercase italic outline-none text-brand-white group-focus-within:text-brand-black placeholder:text-brand-white/20 group-focus-within:placeholder:text-brand-black/20"
                            />
                            <button className="bg-brand-yellow text-brand-black px-12 py-6 font-display text-3xl uppercase italic neo-border shadow-[8px_8px_0_#FF007A] hover:shadow-none transition-all flex items-center justify-center gap-4 group-hover:bg-brand-pink group-hover:text-brand-white">
                                JOIN <Send size={24} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Main Footer Links */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-20 mb-32 items-start">

                    {/* Brand Column */}
                    <div className="space-y-10">
                        <div className="flex items-center gap-4">
                            <img src={footerLogo} alt="CoverMania" className="h-14 invert" />
                            <div className="bg-brand-pink text-white px-4 py-1 neo-border italic font-black uppercase text-sm rotate-6 shadow-[4px_4px_0_black]">GEN Z HQ</div>
                        </div>
                        <p className="font-body font-bold text-lg text-brand-white/40 italic leading-loose">
                            We build armor for the digital era. <br /> Streetwear meets military-grade protection. <br /> Strictly for the dreamers.
                        </p>
                        <div className="flex gap-4">
                            <button className="p-4 bg-brand-white/5 neo-border hover:bg-brand-pink transition-all group">
                                <Instagram size={28} className="group-hover:scale-110" />
                            </button>
                            <button className="p-4 bg-brand-white/5 neo-border hover:bg-brand-teal transition-all group">
                                <Twitter size={28} className="group-hover:scale-110" />
                            </button>
                            <button className="p-4 bg-brand-white/5 neo-border hover:bg-brand-yellow hover:text-brand-black transition-all group">
                                <Youtube size={28} className="group-hover:scale-110" />
                            </button>
                        </div>
                    </div>

                    {/* Columns */}
                    <div className="space-y-8">
                        <h4 className="font-display text-4xl uppercase italic text-brand-yellow">SHOP HUB</h4>
                        <nav className="flex flex-col gap-4 font-body font-black uppercase text-sm tracking-widest text-brand-white/60">
                            {["All Drops", "Limited Eras", "The Armor", "Gifting Hub", "Drip Points"].map(link => (
                                <a key={link} href="#" className="hover:text-brand-pink transition-colors flex items-center gap-2 group">
                                    <div className="w-0 h-1 bg-brand-pink group-hover:w-4 transition-all" /> {link}
                                </a>
                            ))}
                        </nav>
                    </div>

                    <div className="space-y-8">
                        <h4 className="font-display text-4xl uppercase italic text-brand-teal">SUPPORT</h4>
                        <nav className="flex flex-col gap-4 font-body font-black uppercase text-sm tracking-widest text-brand-white/60">
                            {["Track Drop", "Returns FAQ", "Global Ship", "Privacy Bible", "Terms of War"].map(link => (
                                <a key={link} href="#" className="hover:text-brand-teal transition-colors flex items-center gap-2 group">
                                    <div className="w-0 h-1 bg-brand-teal group-hover:w-4 transition-all" /> {link}
                                </a>
                            ))}
                        </nav>
                    </div>

                    <div className="space-y-8">
                        <h4 className="font-display text-4xl uppercase italic text-brand-pink">CONTACT</h4>
                        <div className="font-body font-black uppercase text-sm tracking-widest text-brand-white/60 space-y-4">
                            <p>HQ: CASETIFY ST, DRIP CITY 404</p>
                            <p className="text-brand-white">SQUAD@COVERMANIA.COM</p>
                            <div className="pt-6 flex gap-4 opacity-50">
                                <CreditCard size={24} />
                                <Apple size={24} />
                                <Wallet size={24} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Legal & Credits */}
                <div className="flex flex-col lg:flex-row justify-between items-center gap-10 border-t-4 border-brand-white/5 pt-20">
                    <p className="text-xs font-black uppercase tracking-[0.5em] text-brand-white/20">
                        © 2026 COVER MANIA. HAND-CRAFTED UNDER PRESSURE.
                    </p>
                    <div className="flex items-center gap-12 font-display text-xl uppercase italic text-brand-white/40">
                        <span className="flex items-center gap-2">MADE WITH <Zap size={16} fill="#FF007A" className="text-brand-pink" /> IN DRIP CITY</span>
                        <span className="hidden md:inline">★</span>
                        <span className="text-brand-yellow">MAIN CHARACTER CERTIFIED</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
