import React from 'react';

const Footer = () => {
    return (
        <footer className="py-12 px-6 border-t border-[var(--theme-card-border)]">
            <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="text-center md:text-left">
                    <div className="text-xl font-bold text-[var(--theme-text)] mb-2">
                        PORT<span className="text-purple-500 dark:text-white">FOLIO.</span>
                    </div>
                    <p className="text-[var(--theme-text-muted)] text-sm">
                        © 2026 All Rights Reserved. Designed for Excellence.
                    </p>
                </div>

                <div className="flex gap-8">
                    <a href="#about" className="text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] transition-colors text-xs font-bold uppercase tracking-widest">About</a>
                    <a href="#projects" className="text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] transition-colors text-xs font-bold uppercase tracking-widest">Projects</a>
                    <a href="#contact" className="text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] transition-colors text-xs font-bold uppercase tracking-widest">Contact</a>
                </div>

                <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] transition-all cursor-pointer">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
                    </div>
                    <div className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] transition-all cursor-pointer">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
