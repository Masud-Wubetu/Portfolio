import React from 'react';
import BubbleText from './BubbleText';
import profilePic from '../assets/hero.png';

const Hero = () => {
    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center px-6 pt-32 pb-20 overflow-hidden z-30">
            <div className="container mx-auto relative z-40">
                <div className="max-w-7xl mx-auto text-center">
                    <div className="relative mb-10 flex justify-center">
                        <div className="relative group">
                            {/* Animated background glow */}
                            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200 animate-pulse"></div>

                            {/* Profile Image Container */}
                            <div className="relative w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden border-2 border-[var(--theme-text)] shadow-2xl transform transition-transform duration-500 hover:scale-105">
                                <img
                                    src={profilePic}
                                    alt="Masud"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="mb-8 overflow-hidden">
                        <span className="text-xl md:text-2xl font-black text-[var(--theme-text)] tracking-[0.4em] uppercase animate-slide-up opacity-0">

                        </span>
                    </div>

                    <h1 className="text-6xl">
                        <BubbleText text="Hello I am" />
                        <BubbleText text="MASUD Wubetu" className="text-purple-500 text-[10vw] md:text-[8rem] lg:text-[10rem] font-black text-[var(--theme-text)] leading-[0.8] tracking-[-0.06em] font-display mb-12 uppercase select-none " />.
                    </h1>
                    S
                    <div className="max-w-3xl mx-auto mb-16">
                        <p className="text-2xl md:text-4xl text-[var(--theme-text)] font-light leading-snug font-sans tracking-tight">
                            A senior systems architect building high-performance, immersive digital ecosystems where engineering meets aesthetic perfection.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 md:gap-12">
                        <button className="w-full sm:w-auto px-14 py-6 border-2 border-[var(--theme-text)] text-[var(--theme-text)] font-black text-[10px] tracking-[0.4em] uppercase rounded-full transition-all hover:bg-[var(--theme-text)] hover:text-[var(--theme-bg)] hover:scale-110 active:scale-95 cursor-pointer">
                            Download CV
                        </button>
                        <button className="w-full sm:w-auto px-14 py-6 bg-[var(--theme-text)] text-[var(--theme-bg)] font-black text-[10px] tracking-[0.4em] uppercase rounded-full transition-all hover:scale-110 active:scale-95 shadow-[0_20px_50px_rgba(0,0,0,0.2)] cursor-pointer border-2 border-[var(--theme-text)]">
                            Let's Talk
                        </button>
                    </div>
                </div>
            </div>

            {/* Transition gradient at the bottom to blend with the rest of the site */}
            <div className="absolute bottom-0 left-0 w-full h-80 bg-gradient-to-t from-[var(--theme-bg)] to-transparent z-50 pointer-events-none" />
        </section>
    );
};

export default Hero;
