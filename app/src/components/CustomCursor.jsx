import { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

const CustomCursor = () => {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);

    const springConfig = { damping: 20, stiffness: 250, mass: 0.5 };
    const cursorX = useSpring(0, springConfig);
    const cursorY = useSpring(0, springConfig);

    useEffect(() => {
        const handleMouseMove = (e) => {
            cursorX.set(e.clientX - 10);
            cursorY.set(e.clientY - 10);
            setMousePos({ x: e.clientX, y: e.clientY });
        };

        const handleHover = (e) => {
            const target = e.target;
            if (target.closest('button') || target.closest('a') || target.closest('.cursor-pointer')) {
                setIsHovering(true);
            } else {
                setIsHovering(false);
            }
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseover', handleHover);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseover', handleHover);
        };
    }, [cursorX, cursorY]);

    return (
        <motion.div
            style={{
                x: cursorX,
                y: cursorY
            }}
            animate={{
                scale: isHovering ? 2.5 : 1,
                backgroundColor: isHovering ? '#FF007A' : '#CCFF00'
            }}
            className="fixed top-0 left-0 w-5 h-5 rounded-full pointer-events-none z-[99999] hidden md:block border-2 border-black mix-blend-difference"
        >
            {isHovering && (
                <div className="absolute inset-x-0 -bottom-8 text-center">
                    <span className="font-display text-[8px] text-white uppercase italic tracking-widest whitespace-nowrap">VIEW DRIP</span>
                </div>
            )}
        </motion.div>
    );
};

export default CustomCursor;
