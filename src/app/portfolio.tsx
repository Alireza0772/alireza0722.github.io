'use client'
import React, { useState, useEffect, useRef } from 'react';
import { ReactNode } from 'react';
import dynamic from 'next/dynamic';

const Background = dynamic(() => import('./background'), { ssr: false });

// --- FadeIn ---
const FadeIn: React.FC<{ children: ReactNode; delay?: number; className?: string }> = ({ children, delay = 0, className = "" }) => {
    const ref = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
            { threshold: 0.08 }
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
                transform: visible ? 'translateY(0)' : 'translateY(16px)',
                transition: `opacity 0.5s ease ${delay}ms, transform 0.5s ease ${delay}ms`,
            }}
        >
            {children}
        </div>
    );
};

export default function Portfolio() {
    return (
        <div className="min-h-screen bg-[#0f0f0f] text-[#ccc] relative">
            <Background />

            {/* HEADER */}
            <FadeIn>
                <header className="max-w-3xl mx-auto px-6 pt-20 pb-16 text-center relative z-10">
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#f0f0f0]">
                        Alireza Senobari
                    </h1>
                    <p className="mt-3 text-lg text-[#777] font-light">
                        Software Engineer &middot; Distributed Systems Architect &middot; Full-Stack Developer
                    </p>
                    <p className="mt-4 text-sm text-[#555]">
                        alirezasnbr@gmail.com
                    </p>
                    <div className="flex justify-center gap-5 mt-5">
                        <a href="https://github.com/alireza0722" target="_blank" rel="noopener noreferrer" className="text-sm text-[#666] hover:text-[#e0e0e0] transition-colors underline underline-offset-4 decoration-[#333] hover:decoration-[#e0e0e0]">GitHub</a>
                        <a href="https://linkedin.com/in/alirezasenobari" target="_blank" rel="noopener noreferrer" className="text-sm text-[#666] hover:text-[#e0e0e0] transition-colors underline underline-offset-4 decoration-[#333] hover:decoration-[#e0e0e0]">LinkedIn</a>
                        <a href="https://alireza0722-github-io.vercel.app" target="_blank" rel="noopener noreferrer" className="text-sm text-[#666] hover:text-[#e0e0e0] transition-colors underline underline-offset-4 decoration-[#333] hover:decoration-[#e0e0e0]">Website</a>
                    </div>
                </header>
            </FadeIn>

            <div className="max-w-3xl mx-auto px-6 pb-20 relative z-10">

                {/* ABOUT */}
                <FadeIn delay={80}>
                    <section className="mb-16">
                        <SectionTitle>About</SectionTitle>
                        <p className="text-[15px] text-[#999] leading-[1.8]">
                            Computer engineer with 10+ years of experience designing enterprise software and distributed systems.
                            Core expertise in microservice architecture with the .NET ecosystem and front-end development with React and TypeScript.
                            Hands-on experience building multi-tenant SaaS platforms, event-driven systems, and real-time applications.
                            Strong foundation in mathematics, physics, and computational geometry applied to solving complex engineering problems.
                        </p>
                    </section>
                </FadeIn>

                {/* SKILLS */}
                <FadeIn>
                    <section className="mb-16">
                        <SectionTitle>Skills</SectionTitle>
                        <div className="space-y-4">
                            <SkillRow label="Languages" value="C# (.NET 10+), TypeScript, JavaScript, Python, Swift, SQL" />
                            <SkillRow label="Backend" value="ASP.NET Core, Entity Framework Core, .NET Aspire, YARP, RabbitMQ + MassTransit, SignalR, Django, Express.js, Blazor, WPF" />
                            <SkillRow label="Architecture" value="Microservices, DDD, CQRS, MVVM, Repository Pattern, Event-Driven, Multi-Tenant SaaS" />
                            <SkillRow label="Frontend" value="React 19, Next.js 15/16, Vite, Tailwind CSS, Redux Toolkit, Zustand, TanStack Query, Framer Motion, TipTap, Recharts" />
                            <SkillRow label="Mobile" value="Swift / SwiftUI (iOS, macOS, watchOS), Metal (GPU Graphics), WPF" />
                            <SkillRow label="Data" value="PostgreSQL, SQLite, Redis, ElasticSearch, MinIO (S3)" />
                            <SkillRow label="DevOps" value="Docker, Traefik, Serilog + Seq, OpenTelemetry, GitLab CI/CD, Nginx" />
                            <SkillRow label="AI / ML" value="TensorFlow, PyTorch, scikit-learn, NLP, Classification, Clustering" />
                        </div>
                    </section>
                </FadeIn>

                {/* FEATURED PROJECTS */}
                <FadeIn>
                    <section className="mb-16">
                        <SectionTitle>Featured Projects</SectionTitle>
                        <div className="space-y-8">
                            <ProjectCard
                                title="Modirjan"
                                subtitle="Building Management Platform"
                                role="Software Architect & Senior Developer"
                                description="Distributed multi-tenant platform with 10 microservices for building management and resident services. Real-time notifications, role-based access, Jalali calendar, PWA."
                                technologies={[".NET 10", "ASP.NET Core", "PostgreSQL", "Redis", "RabbitMQ", "MassTransit", "SignalR", "YARP", "React 19", "TypeScript", "Tailwind", "Docker"]}
                            />
                            <ProjectCard
                                title="Mandegar CRM"
                                subtitle="Construction Project Management"
                                role="Software Architect & Senior Developer"
                                description="Multi-tenant SaaS with 8 microservices for construction companies. Financial tracking with VAT calculation, daily reporting, resource management, rich text editing."
                                technologies={[".NET 10", ".NET Aspire", "PostgreSQL", "RabbitMQ", "MinIO", "React 19", "TypeScript", "Redux Toolkit", "TanStack Query", "Serilog", "Docker"]}
                            />
                            <ProjectCard
                                title="PapitalSuite"
                                subtitle="Textile Design App (macOS)"
                                role="Lead Developer"
                                description="Professional macOS application for textile pattern design with interactive editors and GPU-accelerated 3D rendering via Metal. Optimized for Apple Silicon."
                                technologies={["Swift", "SwiftUI", "Metal", "Combine", "Xcode"]}
                            />
                        </div>
                    </section>
                </FadeIn>

                {/* OTHER PROJECTS */}
                <FadeIn>
                    <section className="mb-16">
                        <SectionTitle>Other Projects</SectionTitle>
                        <div className="space-y-3">
                            <ProjectRow name="Hadi" desc="Personnel management & survey system" tech="Django, .NET Aspire, PostgreSQL" />
                            <ProjectRow name="Sourinex Exchange" desc="Currency rate tracking & transaction platform" tech="Next.js, Express.js, Docker, Traefik" />
                            <ProjectRow name="react-scheduler-pro" desc="Open-source React scheduler with multi-calendar support" tech="React, TypeScript, pnpm, Vite" />
                            <ProjectRow name="Social & Web Crawlers" desc="Data collection from social networks and app stores" tech="Python, Django, ElasticSearch, asyncio" />
                            <ProjectRow name="Acunetix Engine" desc="Vulnerability scanner automation" tech="Python, REST API" />
                            <ProjectRow name="Sindbad" desc="iOS/watchOS app with widgets and Live Activity" tech="Swift, SwiftUI, WidgetKit" />
                            <ProjectRow name="cloud-app" desc="Multi-cloud integration boilerplate" tech=".NET, WPF, Angular" />
                        </div>
                    </section>
                </FadeIn>

                {/* SPECIALIZATIONS */}
                <FadeIn>
                    <section className="mb-16">
                        <SectionTitle>Specializations</SectionTitle>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-4">
                            <SpecItem title="Enterprise Microservices" desc="10+ service systems with .NET Aspire orchestration" />
                            <SpecItem title="Multi-Tenant SaaS" desc="Data isolation, granular role-based access control" />
                            <SpecItem title="Event-Driven Architecture" desc="Async messaging with RabbitMQ + MassTransit" />
                            <SpecItem title="Farsi / RTL Support" desc="Jalali calendar, PWA, full RTL layouts" />
                            <SpecItem title="GPU Graphics" desc="Metal programming, real-time 3D rendering" />
                            <SpecItem title="Applied Machine Learning" desc="Business analytics, NLP, classification models" />
                        </div>
                    </section>
                </FadeIn>

                {/* EDUCATION */}
                <FadeIn>
                    <section className="mb-16">
                        <SectionTitle>Education & Languages</SectionTitle>
                        <div className="flex flex-col sm:flex-row sm:gap-16">
                            <div>
                                <p className="text-[15px] text-[#bbb]">B.Sc. Computer Engineering</p>
                            </div>
                            <div className="mt-3 sm:mt-0">
                                <p className="text-[15px] text-[#999]">Farsi <span className="text-[#666]">(Native)</span> &middot; English <span className="text-[#666]">(Professional)</span></p>
                            </div>
                        </div>
                    </section>
                </FadeIn>

                {/* FOOTER */}
                <footer className="pt-8 border-t border-[#1e1e1e] text-center">
                    <p className="text-xs text-[#444]">&copy; {new Date().getFullYear()} Alireza Senobari</p>
                </footer>
            </div>
        </div>
    );
}

// --- Components ---

function SectionTitle({ children }: { children: string }) {
    return (
        <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#666] mb-5">
            {children}
        </h2>
    );
}

function SkillRow({ label, value }: { label: string; value: string }) {
    return (
        <div className="flex items-start gap-4">
            <span className="text-xs uppercase tracking-wider text-[#555] w-24 shrink-0 pt-[3px] text-right">{label}</span>
            <span className="text-[14px] text-[#999] leading-relaxed">{value}</span>
        </div>
    );
}

function ProjectCard({ title, subtitle, role, description, technologies }: {
    title: string; subtitle: string; role: string; description: string; technologies: string[];
}) {
    return (
        <div className="border border-[#1e1e1e] rounded-lg p-6 hover:border-[#333] transition-colors duration-200 bg-[#161616]">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
                <h3 className="text-base font-semibold text-[#e0e0e0]">
                    {title} <span className="font-normal text-[#666]">&mdash; {subtitle}</span>
                </h3>
                <span className="text-[11px] text-[#555] shrink-0">{role}</span>
            </div>
            <p className="text-[13px] text-[#888] leading-relaxed mt-2 mb-4">{description}</p>
            <div className="flex flex-wrap gap-1.5">
                {technologies.map(t => (
                    <span key={t} className="text-[11px] px-2 py-0.5 rounded-full bg-[#1a1a1a] text-[#777] border border-[#252525]">{t}</span>
                ))}
            </div>
        </div>
    );
}

function ProjectRow({ name, desc, tech }: { name: string; desc: string; tech: string }) {
    return (
        <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 py-2 border-b border-[#1a1a1a] last:border-0">
            <span className="text-[14px] font-medium text-[#ccc] shrink-0">{name}</span>
            <span className="text-[13px] text-[#666] flex-1">{desc}</span>
            <span className="text-[11px] text-[#555] shrink-0">{tech}</span>
        </div>
    );
}

function SpecItem({ title, desc }: { title: string; desc: string }) {
    return (
        <div>
            <p className="text-[14px] font-medium text-[#bbb]">{title}</p>
            <p className="text-[13px] text-[#666] mt-0.5">{desc}</p>
        </div>
    );
}
