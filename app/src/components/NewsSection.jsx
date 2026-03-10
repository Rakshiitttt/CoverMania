import { motion } from 'framer-motion';
import { Clock, Tag, ArrowUpRight } from 'lucide-react';
import p2 from '../assets/product-2.jpg';
import p3 from '../assets/product-3.jpg';
import p4 from '../assets/product-4.jpg';
import heroImg from '../assets/lifestyle-1.jpg';

const articles = [
    {
        date: "MAR 02, 2026",
        category: "CULTURE",
        readTime: "5 MIN READ",
        title: "HOW THE 'RAVE ERA' IS REDEFINING STREETWEAR PROTECTION",
        image: p2,
        isEditorPick: true
    },
    {
        date: "FEB 24, 2026",
        category: "DESIGN",
        readTime: "3 MIN READ",
        title: "MINIMALISM IS DEAD: WHY YOUR CASE SHOULD BE LOUD",
        image: p3,
        isEditorPick: false
    },
    {
        date: "FEB 18, 2026",
        category: "DROP NEWS",
        readTime: "2 MIN READ",
        title: "INSIDE THE 'HEART CORE' DROP: BEHIND THE SCENES",
        image: p4,
        isEditorPick: false
    }
];

const NewsSection = () => {
    return (
        <section className="py-32 md:py-48 px-6 bg-brand-white relative overflow-hidden">
            <div className="container mx-auto">
                <div className="flex flex-col xl:flex-row justify-between items-end gap-10 mb-20 border-b-8 border-brand-black pb-12">
                    <div className="space-y-4">
                        <span className="text-brand-pink font-display text-2xl uppercase italic tracking-widest">EDITORIAL CONTENT</span>
                        <h2 className="text-8xl md:text-[10rem] font-display font-black uppercase tracking-tighter leading-none text-brand-black">
                            THE <span className="italic text-stroke">DRIP BIBLE</span>
                        </h2>
                    </div>
                    <motion.a
                        whileHover={{ scale: 1.05, rotate: -2 }}
                        href="#"
                        className="bg-brand-black text-brand-yellow px-12 py-5 font-display text-2xl uppercase italic neo-border shadow-[10px_10px_0_#FF007A]"
                    >
                        VIEW THE ARCHIVE →
                    </motion.a>
                </div>

                {/* Hero Blog Post Card */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="group cursor-pointer mb-24 relative"
                >
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 neo-border-thick bg-brand-black overflow-hidden shadow-[15px_15px_0_#CCFF00]">
                        <div className="aspect-video lg:aspect-square overflow-hidden border-r-4 border-brand-black relative">
                            <img src={heroImg} alt="Hero Article" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                            <div className="absolute top-6 left-6 bg-brand-yellow text-brand-black px-6 py-2 font-display text-xl uppercase italic neo-border">
                                FEATURED DROP
                            </div>
                        </div>
                        <div className="p-10 md:p-20 flex flex-col justify-center bg-brand-white text-brand-black">
                            <div className="flex gap-6 text-xs font-black uppercase tracking-widest mb-8 text-brand-black/40">
                                <span className="flex items-center gap-2"><Tag size={12} className="text-brand-pink" /> SUSTAINABILITY</span>
                                <span className="flex items-center gap-2"><Clock size={12} /> 8 MIN READ</span>
                            </div>
                            <h3 className="text-5xl md:text-8xl font-display font-black uppercase leading-[0.9] mb-12 group-hover:text-brand-pink transition-colors">
                                THE FUTURE OF <br /> <span className="italic">BIODEGRADABLE</span> <br /> ARMOR
                            </h3>
                            <p className="font-body font-bold text-xl text-brand-black/60 max-w-lg mb-12 italic">
                                We explored the depths of mycelium-based protection to see if mushrooms can survive a 10ft drop test.
                            </p>
                            <div className="flex items-center gap-4 group-hover:gap-8 transition-all">
                                <span className="font-display text-3xl uppercase italic border-b-4 border-brand-black">READ FULL STORY</span>
                                <ArrowUpRight size={32} />
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Article Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
                    {articles.map((article, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                            className="group cursor-pointer flex flex-col h-full"
                        >
                            <div className="relative aspect-video mb-10 overflow-hidden neo-border bg-brand-black shadow-[8px_8px_0_black]">
                                <img
                                    src={article.image}
                                    alt={article.title}
                                    className="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-105 transition-all duration-700"
                                />
                                {article.isEditorPick && (
                                    <div className="absolute top-4 right-4 bg-brand-pink text-brand-white px-4 py-1 font-display text-lg italic neo-border rotate-3 shadow-[4px_4px_0_black]">
                                        EDITOR'S PICK
                                    </div>
                                )}
                            </div>

                            <div className="flex gap-6 text-[10px] font-black uppercase tracking-widest text-brand-black/30 mb-6">
                                <span className="text-brand-pink">{article.category}</span>
                                <span className="flex items-center gap-1"><Clock size={10} /> {article.readTime}</span>
                                <span>{article.date}</span>
                            </div>

                            <h3 className="text-4xl font-display font-black uppercase leading-[0.9] group-hover:text-brand-pink transition-colors">
                                {article.title}
                            </h3>

                            <div className="mt-8 pt-8 border-t border-brand-black/10 flex items-center justify-between">
                                <span className="text-xs font-black uppercase tracking-[0.2em] group-hover:italic transition-all">
                                    READ INSIGHTS
                                </span>
                                <ArrowUpRight size={20} className="translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Background Texture Blur */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-brand-yellow/5 blur-[120px] pointer-events-none" />
        </section>
    );
};

export default NewsSection;
