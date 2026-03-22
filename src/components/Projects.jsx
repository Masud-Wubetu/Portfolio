import React from 'react';
import BubbleText from './BubbleText';
import fintechImg from '../assets/projects/fintech.png';
import ecommerceImg from '../assets/projects/ecommerce.png';
import crmImg from '../assets/projects/crm.png';
import amazonImg from '../assets/projects/amazon.jpg';
import melodifyImg from '../assets/projects/melodify.png';
import ethpayImg from '../assets/projects/ethpay.png';

const Projects = () => {
    const projects = [
        {
            title: "Amazon Clone",
            category: "E-Commerce",
            description: "A sophisticated Amazon replica with complex UI, Stripe payments, and Firebase integration.",
            tags: ["React", "Stripe", "Firebase", "MUI"],
            image: amazonImg,
            github: "https://github.com/Masud-Wubetu/Amazon-Clone",
            color: "from-purple-500/20 to-cyan-500/20"
        },
        {
            title: "ETHIPAY Gateway",
            category: "FinTech",
            description: "A robust payment processing gateway designed for the Ethiopian market, supporting various local integrations.",
            tags: ["React", "Tailwind", "Axios", "Django"],
            image: ethpayImg,
            github: "https://github.com/Masud-Wubetu/ETHIPAY_GATEWAY",
            color: "from-blue-500/20 to-purple-500/20"
        },
        {
            title: "Melodify",
            category: "Music Streaming",
            description: "A high-end music streaming platform with a focus on premium UI/UX, featuring playlist management and real-time playback.",
            tags: ["nodejs", "express", "React", "Zustand", "Tailwind", "Vite"],
            image: melodifyImg,
            github: "https://github.com/Masud-Wubetu/Melodify",
            color: "from-cyan-500/20 to-blue-500/20"
        },
        {
            title: "payNova",
            category: "Digital Payments",
            description: "Full-stack digital wallet and payment system with Mongoose backend and Express integration.",
            tags: ["Node.js", "Express", "MongoDB", "Stripe"],
            image: fintechImg,
            github: "https://github.com/Masud-Wubetu/payNova",
            color: "from-purple-500/20 to-blue-500/20"
        },
        {
            title: "Restaurant Website",
            category: "Hospitality",
            description: "A modern, responsive website for restaurants featuring dynamic menus and online booking capabilities.",
            tags: ["nodejs", "express", "React", "CSS3", "Framer Motion"],
            image: ecommerceImg,
            github: "https://github.com/Masud-Wubetu/Restaurant-website",
            color: "from-blue-500/20 to-cyan-500/20"
        },
        {
            title: "Vidly",
            category: "Entertainment",
            description: "Movie rental and library management system with user authentication and detailed categorization.",
            tags: ["React", "Express", "MongoDB"],
            image: crmImg,
            github: "https://github.com/Masud-Wubetu/Vidly-project",
            color: "from-cyan-500/20 to-purple-500/20"
        },
        {
            title: "MiniGit",
            category: "Developer Tools",
            description: "A lightweight exploration of version control systems, implementing core Git-like functionalities.",
            tags: ["JavaScript", "Node.js", "CLI"],
            image: fintechImg,
            github: "https://github.com/Masud-Wubetu/MiniGitProject",
            color: "from-purple-500/20 to-indigo-500/20"
        },
        {
            title: "OTP Auth System",
            category: "Security",
            description: "Secure authentication module providing One-Time Password generation and verification.",
            tags: ["Node.js", "Express", "Security"],
            image: crmImg,
            github: "https://github.com/Masud-Wubetu/OTP--Auth-System",
            color: "from-blue-500/20 to-indigo-500/20"
        }
    ];

    return (
        <section id="projects" className="py-32 px-6 relative">
            <div className="container mx-auto">
                <div className="text-center mb-24">
                    <h2 className="text-6xl md:text-8xl font-black text-[var(--theme-text)] mb-8 tracking-tighter font-display leading-[1]">
                        <BubbleText text="Projects" className="text-purple-500" />
                    </h2>
                    <p className="text-[var(--theme-text-muted)] text-xl font-light max-w-2xl mx-auto leading-relaxed font-sans">
                        Explorations in high-end design and technical precision. Each project represents a unique challenge solved with proprietary patterns.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="group glass-card overflow-hidden hover:border-purple-500/40 transition-all duration-1000 hover:-translate-y-4"
                        >
                            <div className="h-72 relative overflow-hidden flex items-center justify-center">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[var(--theme-bg)] via-transparent to-transparent opacity-80" />

                                <span className="absolute top-6 right-6 px-4 py-1.5 bg-[var(--theme-bg)]/60 backdrop-blur-xl rounded-full text-[9px] font-black text-[var(--theme-text-muted)] border border-[var(--theme-card-border)] uppercase tracking-[0.4em]">
                                    Evolution v.4
                                </span>
                            </div>

                            <div className="p-10">
                                <span className="text-[10px] font-black text-purple-500 dark:text-purple uppercase tracking-[0.5em] mb-4 block">
                                    {project.category}
                                </span>
                                <h3 className="text-3xl font-black text-[var(--theme-text)] mb-6 group-hover:text-purple-400 dark:group-hover:text-puple transition-colors font-display tracking-tight">
                                    {project.title}
                                </h3>
                                <p className="text-[var(--theme-text-muted)] text-base font-light leading-relaxed mb-10 h-24 overflow-hidden">
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-3 mb-12">
                                    {project.tags.map((tag) => (
                                        <span key={tag} className="px-4 py-1.5 bg-[var(--theme-card-bg)] text-[var(--theme-text-muted)] text-[9px] font-black uppercase tracking-widest rounded-lg border border-[var(--theme-card-border)] group-hover:border-[var(--theme-text)]/20 transition-colors">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 text-[var(--theme-text)] font-black text-[10px] tracking-[0.3em] uppercase group-hover:gap-6 transition-all cursor-pointer"
                                >
                                    Source Code
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-purple-500 dark:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </a>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-24 text-center">
                    <button className="px-16 py-6 glass-card bg-[var(--theme-card-bg)] hover:bg-[var(--theme-card-bg)] text-[var(--theme-text)] font-black text-[10px] tracking-[0.4em] uppercase rounded-full transition-all hover:scale-110 active:scale-95 cursor-pointer border border-[var(--theme-card-border)]">
                        Access Complete Archive
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Projects;
