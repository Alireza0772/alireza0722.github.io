'use client'
import React, { useCallback, useState, useEffect, useRef } from 'react';
import { TypeAnimation } from 'react-type-animation';
import Particles from "react-particles";
import type { Container, Engine, ISourceOptions } from "tsparticles-engine";
import { loadSlim } from "tsparticles-slim";
import { ReactNode } from 'react';

// --- SuperpositionText ---
const SYMBOLS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=~[]{}|;:,.<>?";

const SuperpositionText: React.FC<{ text: string; className?: string }> = ({ text, className }) => {
    const [display, setDisplay] = useState<string[]>(() => Array.from(text).map(() => ""));
    useEffect(() => {
        let frame = 0;
        let raf: number;
        const maxFrames = 10;
        const collapseDelay = 2;
        function animate() {
            const next = Array.from(text).map(() => "");
            let done = true;
            for (let i = 0; i < text.length; i++) {
                if (frame < i * collapseDelay + maxFrames) {
                    next[i] = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
                    done = false;
                } else {
                    next[i] = text[i];
                }
            }
            setDisplay(next);
            frame++;
            if (!done) raf = requestAnimationFrame(animate);
        }
        raf = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(raf);
        // eslint-disable-next-line
    }, [text]);
    return (
        <span className={className} style={{ fontFamily: 'monospace', letterSpacing: '0.12em', display: 'inline-block' }}>
            {display.map((c, i) => <span key={i}>{c}</span>)}
        </span>
    );
};

// --- FadeIn ---
const FadeIn: React.FC<{ children: ReactNode; delay?: number; className?: string }> = ({ children, delay = 0, className = "" }) => {
    const ref = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
            { threshold: 0.05 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);
    return (
        <div
            ref={ref}
            className={className}
            style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(20px)',
                transition: `opacity 0.5s ease ${delay}ms, transform 0.5s ease ${delay}ms`,
            }}
        >
            {children}
        </div>
    );
};

const PortfolioRetroEnhanced = () => {
    const name = "Alireza Senobari";
    const [currentDate, setCurrentDate] = useState("");

    useEffect(() => { setCurrentDate(new Date().toISOString()); }, []);

    const particlesInit = useCallback(async (engine: Engine) => { await loadSlim(engine); }, []);
    const particlesLoaded = useCallback(async (_container: Container | undefined) => {}, []);

    const particlesOptions: ISourceOptions = {
        fpsLimit: 60,
        particles: {
            number: { value: 180, density: { enable: true, area: 900 } },
            color: { value: ["#00ffff", "#00ff00", "#333333"] },
            shape: { type: ["square", "line"] },
            opacity: {
                value: { min: 0.05, max: 0.25 },
                animation: { enable: true, speed: 0.4, sync: false, minimumValue: 0.05 }
            },
            size: { value: { min: 1, max: 2 } },
            links: { enable: true, distance: 120, color: "#1a3a3a", opacity: 0.12, width: 1 },
            move: {
                enable: true, speed: 0.5, direction: "none", random: true,
                straight: false, outModes: { default: "out" },
            },
        },
        interactivity: {
            events: { onHover: { enable: true, mode: "bubble" }, onClick: { enable: false }, resize: true },
            modes: { bubble: { distance: 150, size: 5, duration: 2, opacity: 0.5 } }
        },
        detectRetina: true,
    };

    const SectionTitle = ({ children }: { children: string }) => (
        <h2 className="text-base md:text-lg font-bold mb-5 text-cyan-400 font-mono uppercase tracking-[0.2em] border-b border-cyan-800/40 pb-3">
            <span className="text-cyan-600 mr-2">//</span>{children}
        </h2>
    );

    const SkillRow = ({ label, value }: { label: string; value: string }) => (
        <div className="flex items-start gap-3 py-2.5 border-b border-gray-800/30 last:border-0">
            <span className="text-cyan-500/80 font-mono text-[11px] uppercase tracking-wider w-32 md:w-36 shrink-0 pt-0.5">{label}</span>
            <span className="text-gray-400 text-[13px] leading-relaxed">{value}</span>
        </div>
    );

    return (
        <div className="bg-[#0a0a0c] text-gray-300 font-mono leading-normal min-h-screen relative overflow-x-hidden">
            <Particles id="tsparticles" init={particlesInit} loaded={particlesLoaded} options={particlesOptions} className="absolute inset-0 z-0" />
            <div className="absolute inset-0 z-[5] pointer-events-none" style={{
                backgroundImage: 'linear-gradient(rgba(18,18,18,0) 50%, rgba(0,0,0,0.2) 50%), linear-gradient(90deg, rgba(255,0,0,0.03), rgba(0,255,0,0.015), rgba(0,0,255,0.03))',
                backgroundSize: '100% 4px, 8px 100%', opacity: 0.2,
            }} />

            <div className="max-w-4xl mx-auto px-5 py-10 md:px-10 relative z-10">

                {/* HEADER */}
                <FadeIn>
                    <header className="text-center mb-14 border border-cyan-800/30 bg-black/50 backdrop-blur-sm p-8 md:p-10 relative">
                        <span className="absolute top-0 left-0 w-2 h-2 bg-cyan-500 animate-pulse" />
                        <span className="absolute top-0 right-0 w-2 h-2 bg-cyan-500 animate-[pulse_1.5s_ease-in-out_infinite]" />
                        <span className="absolute bottom-0 left-0 w-2 h-2 bg-cyan-500 animate-[pulse_1.7s_ease-in-out_infinite]" />
                        <span className="absolute bottom-0 right-0 w-2 h-2 bg-cyan-500 animate-pulse" />

                        <SuperpositionText text={name} className="text-2xl md:text-4xl font-bold text-green-400 uppercase tracking-[0.15em]" />
                        <div className="text-sm text-cyan-500/70 mt-3 h-6">
                            <TypeAnimation
                                sequence={['// Software Engineer', 2500, '// Distributed Systems Architect', 2500, '// Full-Stack Developer', 2500]}
                                wrapper="span" speed={50} cursor={true} repeat={Infinity}
                            />
                        </div>
                        <div className="mt-4 text-[11px] text-gray-600">
                            alirezasnbr@gmail.com
                        </div>
                    </header>
                </FadeIn>

                {/* ABOUT */}
                <FadeIn delay={100}>
                    <section className="mb-12">
                        <SectionTitle>About</SectionTitle>
                        <p className="text-[13px] text-gray-400 leading-relaxed max-w-3xl">
                            Computer engineer with <span className="text-cyan-400">10+ years</span> of experience in enterprise software and distributed systems.
                            Specializing in <span className="text-cyan-400">microservice architecture</span> with .NET and front-end development with React/TypeScript.
                            Experience building multi-tenant SaaS platforms, event-driven systems, and real-time applications.
                            Strong foundation in mathematics, physics, and computational geometry.
                        </p>
                    </section>
                </FadeIn>

                {/* SKILLS */}
                <FadeIn delay={150}>
                    <section className="mb-12">
                        <SectionTitle>Skills</SectionTitle>
                        <div className="border border-gray-800/40 bg-gray-950/50 p-5">
                            <SkillRow label="Languages" value="C# (.NET 10+) · TypeScript · JavaScript · Python · Swift · SQL" />
                            <SkillRow label="Backend" value="ASP.NET Core · EF Core · .NET Aspire · YARP · RabbitMQ + MassTransit · SignalR · Django · Express.js · WPF · Blazor" />
                            <SkillRow label="Patterns" value="Microservices · DDD · CQRS · MVVM · Repository · Event-Driven · Multi-Tenant SaaS" />
                            <SkillRow label="Frontend" value="React 19 · Next.js 15/16 · Vite · Tailwind CSS · Redux Toolkit · Zustand · TanStack Query · Framer Motion · TipTap · Recharts" />
                            <SkillRow label="Mobile" value="Swift / SwiftUI (iOS, macOS, watchOS) · Metal (GPU) · WPF" />
                            <SkillRow label="Database" value="PostgreSQL · SQLite · Redis · ElasticSearch · MinIO" />
                            <SkillRow label="DevOps" value="Docker · Traefik · Serilog + Seq · OpenTelemetry · GitLab CI/CD · Nginx" />
                            <SkillRow label="AI / ML" value="TensorFlow · PyTorch · scikit-learn · NLP · Classification · Clustering" />
                        </div>
                    </section>
                </FadeIn>

                {/* FEATURED PROJECTS */}
                <FadeIn>
                    <section className="mb-12">
                        <SectionTitle>Featured Projects</SectionTitle>
                        <div className="space-y-4">

                            {/* Modirjan */}
                            <div className="border border-gray-800/40 bg-gray-950/50 p-5 hover:border-cyan-800/40 transition-colors duration-300">
                                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 mb-2">
                                    <h3 className="text-sm font-bold text-cyan-300 font-mono">Modirjan — Building Management Platform</h3>
                                    <span className="text-[10px] text-gray-600 font-mono">Software Architect</span>
                                </div>
                                <p className="text-[12px] text-gray-500 mb-3">Distributed multi-tenant platform with 10 microservices for building management and resident services.</p>
                                <div className="flex flex-wrap gap-1.5">
                                    {[".NET 10", "ASP.NET Core", "PostgreSQL", "Redis", "RabbitMQ", "MassTransit", "SignalR", "YARP", "React 19", "TypeScript", "Tailwind", "Docker"].map(t => (
                                        <span key={t} className="text-[10px] px-1.5 py-0.5 border border-cyan-900/40 text-cyan-500/70 font-mono">{t}</span>
                                    ))}
                                </div>
                            </div>

                            {/* Mandegar CRM */}
                            <div className="border border-gray-800/40 bg-gray-950/50 p-5 hover:border-cyan-800/40 transition-colors duration-300">
                                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 mb-2">
                                    <h3 className="text-sm font-bold text-cyan-300 font-mono">Mandegar CRM — Construction Project Management</h3>
                                    <span className="text-[10px] text-gray-600 font-mono">Software Architect</span>
                                </div>
                                <p className="text-[12px] text-gray-500 mb-3">Multi-tenant SaaS with 8 microservices for construction companies — financial tracking, team management, daily reporting.</p>
                                <div className="flex flex-wrap gap-1.5">
                                    {[".NET 10", ".NET Aspire", "PostgreSQL", "RabbitMQ", "MinIO", "React 19", "TypeScript", "Redux Toolkit", "TanStack Query", "Serilog", "Docker"].map(t => (
                                        <span key={t} className="text-[10px] px-1.5 py-0.5 border border-cyan-900/40 text-cyan-500/70 font-mono">{t}</span>
                                    ))}
                                </div>
                            </div>

                            {/* PapitalSuite */}
                            <div className="border border-gray-800/40 bg-gray-950/50 p-5 hover:border-cyan-800/40 transition-colors duration-300">
                                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 mb-2">
                                    <h3 className="text-sm font-bold text-cyan-300 font-mono">PapitalSuite — Textile Design App (macOS)</h3>
                                    <span className="text-[10px] text-gray-600 font-mono">Lead Developer</span>
                                </div>
                                <p className="text-[12px] text-gray-500 mb-3">Professional macOS app for textile pattern design with interactive editors and GPU-accelerated 3D rendering.</p>
                                <div className="flex flex-wrap gap-1.5">
                                    {["Swift", "SwiftUI", "Metal", "Combine", "Xcode"].map(t => (
                                        <span key={t} className="text-[10px] px-1.5 py-0.5 border border-cyan-900/40 text-cyan-500/70 font-mono">{t}</span>
                                    ))}
                                </div>
                            </div>

                        </div>

                        {/* Other projects - compact list */}
                        <div className="mt-6 border-t border-gray-800/30 pt-4">
                            <p className="text-[11px] text-gray-600 font-mono uppercase tracking-wider mb-3">Other Projects</p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
                                {[
                                    { name: "Hadi", desc: "Personnel management & surveys", tech: "Django · .NET Aspire · PostgreSQL" },
                                    { name: "Sourinex Exchange", desc: "Currency rate tracking platform", tech: "Next.js · Express.js · Docker" },
                                    { name: "react-scheduler-pro", desc: "Open-source React scheduler", tech: "React · TypeScript · pnpm" },
                                    { name: "Social Crawlers", desc: "Data collection toolset", tech: "Python · Django · ElasticSearch" },
                                    { name: "Acunetix Engine", desc: "Security scan automation", tech: "Python · REST API" },
                                    { name: "Sindbad", desc: "iOS/watchOS app with Live Activity", tech: "Swift · SwiftUI · WidgetKit" },
                                    { name: "cloud-app", desc: "Multi-cloud integration template", tech: ".NET · WPF · Angular" },
                                ].map(p => (
                                    <div key={p.name} className="flex items-baseline gap-2 py-1.5 border-b border-gray-900/40">
                                        <span className="text-cyan-500/60 text-[10px] font-mono shrink-0">&gt;</span>
                                        <span className="text-[12px] text-gray-400">{p.name}</span>
                                        <span className="text-[11px] text-gray-600">— {p.desc}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                </FadeIn>

                {/* SPECIALIZATIONS */}
                <FadeIn>
                    <section className="mb-12">
                        <SectionTitle>Specializations</SectionTitle>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">
                            {[
                                { title: "Enterprise Microservices", desc: "10+ service distributed systems with .NET Aspire" },
                                { title: "Multi-Tenant SaaS", desc: "Data isolation and granular role-based access" },
                                { title: "Event-Driven Architecture", desc: "Async communication with RabbitMQ + MassTransit" },
                                { title: "Farsi/RTL Support", desc: "Jalali calendar, PWA, full RTL layouts" },
                                { title: "GPU Graphics", desc: "Metal programming, real-time 3D, Instanced Rendering" },
                                { title: "Applied ML", desc: "Business analytics, NLP, classification models" },
                            ].map(s => (
                                <div key={s.title} className="border-l-2 border-cyan-800/30 pl-4 py-1.5 hover:border-cyan-500/50 transition-colors duration-300">
                                    <span className="text-[12px] text-cyan-400/80 font-mono">{s.title}</span>
                                    <p className="text-[11px] text-gray-600 mt-0.5">{s.desc}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                </FadeIn>

                {/* EDUCATION + LANGUAGES + CONTACT */}
                <FadeIn>
                    <section className="mb-10 grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="border border-gray-800/40 bg-gray-950/50 p-4">
                            <p className="text-[10px] text-cyan-600 font-mono uppercase tracking-wider mb-2">Education</p>
                            <p className="text-[13px] text-gray-400">B.Sc. Computer Engineering</p>
                        </div>
                        <div className="border border-gray-800/40 bg-gray-950/50 p-4">
                            <p className="text-[10px] text-cyan-600 font-mono uppercase tracking-wider mb-2">Languages</p>
                            <p className="text-[13px] text-gray-400">Farsi (Native) · English (Professional)</p>
                        </div>
                        <div className="border border-gray-800/40 bg-gray-950/50 p-4">
                            <p className="text-[10px] text-cyan-600 font-mono uppercase tracking-wider mb-2">Links</p>
                            <div className="flex gap-3">
                                <a href="https://github.com/alireza0722" target="_blank" rel="noopener noreferrer" className="text-[12px] text-gray-500 hover:text-cyan-400 transition-colors">GitHub</a>
                                <a href="https://linkedin.com/in/alirezasenobari" target="_blank" rel="noopener noreferrer" className="text-[12px] text-gray-500 hover:text-cyan-400 transition-colors">LinkedIn</a>
                                <a href="https://alireza0722-github-io.vercel.app" target="_blank" rel="noopener noreferrer" className="text-[12px] text-gray-500 hover:text-cyan-400 transition-colors">Website</a>
                            </div>
                        </div>
                    </section>
                </FadeIn>

                {/* FOOTER */}
                <footer className="pt-5 border-t border-gray-800/30 text-center text-[10px] text-gray-700 space-y-0.5">
                    <p>&gt; {new Date().getFullYear()} {name}</p>
                </footer>
            </div>
        </div>
    );
};

export default PortfolioRetroEnhanced;
