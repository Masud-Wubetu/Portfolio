import React from 'react';
import { motion } from 'framer-motion';
import { FiSun, FiMoon } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';

const ThemeToggle = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleTheme}
            className="relative w-14 h-8 flex items-center bg-white/[0.05] dark:bg-black/[0.1] backdrop-blur-md border border-white/5 rounded-full p-1 cursor-pointer transition-colors duration-500"
            aria-label="Toggle Theme"
        >
            <motion.div
                layout
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className="w-6 h-6 bg-gradient-to-tr from-purple-500 to-cyan-400 rounded-full flex items-center justify-center shadow-lg"
                animate={{ x: theme === 'dark' ? 24 : 0 }}
            >
                {theme === 'dark' ? (
                    <FiMoon className="text-white text-xs" />
                ) : (
                    <FiSun className="text-white text-xs" />
                )}
            </motion.div>
        </motion.button>
    );
};

export default ThemeToggle;
