import React from 'react';
import BubbleText from './BubbleText';

const About = () => {
    const skills = [
        { name: 'React / Next.js', level: 95 },
        { name: 'Node.js / Express', level: 90 },
        { name: 'Tailwind CSS', level: 98 },
        { name: 'TypeScript', level: 85 },
        { name: 'Python / Django', level: 80 },
        { name: 'PostgreSQL / MongoDB', level: 88 },
    ];

    return (
        <section id="about" className="py-24 px-6 relative overflow-hidden">
            <div className="container mx-auto">
                <div className="flex flex-col lg:flex-row gap-16 items-start">

                    {/* Left: Bio */}
                    <div className="flex-1">
                        <h2 className="text-5xl md:text-7xl font-black text-[var(--theme-text)] mb-12 tracking-tighter font-display leading-[1]">
                            <BubbleText text="The Vision Behind the Code" className="text-purple-500" />
                        </h2>
                        <div className="space-y-10 text-[var(--theme-text-muted)] text-xl font-light leading-relaxed font-sans max-w-xl">
                            <p>
                                With over half a decade of specialization in the modern JavaScript ecosystem, I bridge the gap between complex engineering requirements and high-end visual storytelling.
                            </p>
                            <p>
                                My philosophy is simple: performance is not just a metric, it's a foundation for user experience. I build systems that are as technically sound as they are visually breathtaking.
                            </p>
                            <div className="flex gap-14 pt-8 border-t border-[var(--theme-card-border)]">
                                <div>
                                    <div className="text-4xl font-black text-[var(--theme-text)] font-display uppercase tracking-widest">50+</div>
                                    <div className="text-[10px] text-[var(--theme-text-muted)] uppercase tracking-[0.3em] font-black mt-2">Projects Delivered</div>
                                </div>
                                <div>
                                    <div className="text-4xl font-black text-[var(--theme-text)] font-display uppercase tracking-widest text-gradient">100%</div>
                                    <div className="text-[10px] text-[var(--theme-text-muted)] uppercase tracking-[0.3em] font-black mt-2">Success Rate</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Skills */}
                    <div className="flex-1 w-full lg:max-w-xl">
                        <div className="glass-card p-10 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 blur-3xl -translate-y-1/2 translate-x-1/2" />
                            <h3 className="text-2xl font-bold text-[var(--theme-text)] mb-8 flex items-center gap-3">
                                <span className="w-8 h-1 bg-purple-500 dark:bg-white" /> My Skillset
                            </h3>
                            <div className="space-y-8">
                                {skills.map((skill) => (
                                    <div key={skill.name}>
                                        <div className="flex justify-between mb-2">
                                            <span className="text-[var(--theme-text)] font-medium">{skill.name}</span>
                                            <span className="text-purple-400 dark:text-white font-bold">{skill.level}%</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-[var(--theme-card-border)] rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full"
                                                style={{ width: `${skill.level}%` }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default About;
