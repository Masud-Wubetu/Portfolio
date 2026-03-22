import React, { useState, useEffect } from 'react';

import ThemeToggle from './ThemeToggle';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About me', href: '#about' },
        { name: 'Experience', href: '#experience' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-700 ${isScrolled ? 'py-6 bg-[var(--theme-bg)]/80 backdrop-blur-2xl border-b border-[var(--theme-card-border)]' : 'py-10 bg-transparent'}`}>
            <div className="container mx-auto px-6 flex justify-between items-center">
                <a href="#home" className={`text-3xl font-black tracking-[0.2em] font-display transition-colors duration-700 ${isScrolled ? 'text-[var(--theme-text)]' : 'text-[var(--theme-text)]'}`}>
                    SYSTEMS<span className="text-purple-500 dark:text-white">.</span>
                </a>

                <div className="hidden md:flex items-center gap-12">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className={`transition-all text-[25px] font-family-sans text-[var(--theme-text)] hover:text-purple-500 dark:hover:text-white`}
                        >
                            {link.name}
                        </a>
                    ))}
                    <div className="flex items-center gap-6">
                        <ThemeToggle />
                        <button className={`px-8 py-3 text-[10px] font-black tracking-[0.3em] uppercase rounded-full transition-all hover:scale-110 active:scale-95 cursor-pointer shadow-xl duration-700 ${isScrolled ? 'bg-[var(--theme-text)] text-[var(--theme-bg)] shadow-white/5' : 'bg-[var(--theme-text)] text-[var(--theme-bg)] shadow-black/20'}`}>
                            INITIATE
                        </button>
                    </div>
                </div>

                {/* Mobile menu icon placeholder */}
                <div className={`md:hidden group cursor-pointer duration-700 text-[var(--theme-text)]`}>
                    <div className={`w-8 h-0.5 mb-2 transition-all group-hover:w-10 bg-[var(--theme-text)]`} />
                    <div className="w-10 h-0.5 bg-purple-500 dark:bg-white" />
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
