import React from 'react';
import { motion } from 'framer-motion';
import BubbleText from './BubbleText';

const skillGroups = [
    {
        title: 'Languages',
        icon: '⟨/⟩',
        skills: [
            { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
            { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' },
            { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
            { name: 'Java', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg' },
            { name: 'C++', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg' },
        ]
    },
    {
        title: 'Frameworks & Libraries',
        icon: '⚛',
        skills: [
            { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
            { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg' },
            { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
            { name: 'Express', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg' },
            { name: 'Django', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg' },
            { name: 'Tailwind', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },

        ],
    },
    {
        title: 'Databases',
        icon: '◉',
        skills: [
            { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg' },
            { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg' },
            { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg' },
            { name: 'Firebase', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg' },
            { name: 'SQLite', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sqlite/sqlite-original.svg' },
        ],
    },
    {
        title: 'Cloud & DevOps',
        icon: '☁',
        skills: [
            { name: 'AWS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg' },
            { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg' },
            { name: 'Vercel', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg' },
        ],
    },

    {
        title: 'Tools',
        icon: '⚙',
        skills: [
            { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg' },
            { name: 'GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg' },
            { name: 'VS Code', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg' },
            { name: 'Figma', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg' },
            { name: 'Postman', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg' },
            { name: 'Linux', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg' },
            { name: 'Jira', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jira/jira-original.svg' },

        ],
    }
];

const SkillCard = ({ name, icon }) => (
    <motion.div
        className="group flex items-center justify-center cursor-pointer"
        title={name}
        whileHover={{
            scale: 2,
            rotate: 15,
            zIndex: 50
        }}
        transition={{
            type: "spring",
            stiffness: 300,
            damping: 15
        }}
    >
        <img
            src={icon}
            alt={name}
            className="w-16 h-16 md:w-20 md:h-20 object-contain transition-all duration-500 group-hover:drop-shadow-[0_0_20px_rgba(168,85,247,0.5)]"
            loading="lazy"
        />
    </motion.div>
);

const Skills = () => {
    return (
        <section id="skills" className="py-32 px-6 relative overflow-hidden">
            {/* Background decorations */}
            <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto">
                {/* Header */}
                <div className="text-center mb-24">
                    <h2 className="text-6xl md:text-8xl font-black text-[var(--theme-text)] mb-8 tracking-tighter font-display leading-[1]">
                        <BubbleText text="Tech Stack" className="text-purple-500" />
                    </h2>
                    <p className="text-[var(--theme-text-muted)] text-xl font-light max-w-2xl mx-auto leading-relaxed font-sans">
                        A curated collection of technologies, frameworks, and tools I leverage to architect world-class digital experiences.
                    </p>
                </div>

                {/* Skill Groups */}
                <div className="space-y-16">
                    {skillGroups.map((group) => (
                        <div key={group.title} className="relative group/section">

                            {/* Group Header */}
                            <div className="flex items-center gap-4 mb-10">
                                <span className="text-xl text-purple-400 dark:text-white font-bold">
                                    {group.icon}
                                </span>
                                <h3 className="text-2xl font-bold text-[var(--theme-text)] font-display tracking-tight">
                                    {group.title}
                                </h3>
                                <span className="h-px flex-1 bg-gradient-to-r from-[var(--theme-card-border)] to-transparent" />
                                <span className="text-[10px] font-bold text-[var(--theme-text-muted)] uppercase tracking-[0.3em]">
                                    {group.skills.length} Skills
                                </span>
                            </div>

                            {/* Skills Row */}
                            <div className="flex flex-wrap justify-center md:justify-start gap-2 md:gap-4">
                                {group.skills.map((skill) => (
                                    <SkillCard key={skill.name} {...skill} />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
