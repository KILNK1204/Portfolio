import { motion } from "motion/react"
import SectionHeading from "./SectionHeading"

const stats = [
    { value: "2+", label: "Years of industry experience" },
    { value: "11+", label: "Production & academic projects" },
    { value: "3.75", label: "Graduate GPA at U of T" },
]

const facts = [
    { label: "Based in", value: "Toronto, Canada" },
    { label: "Education", value: "M.Eng ECE · U of T" },
    { label: "Focus", value: "Mobile · Web · AI" },
]

const focusAreas = [
    {
        title: "Mobile",
        description: "Production Flutter features with BLoC, REST APIs, optimistic updates and regression tests.",
        icon: <path d="M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM12 18h.01" />,
    },
    {
        title: "Full-Stack",
        description: "Typed web apps and REST services, from database schema to polished interface.",
        icon: <path d="m18 16 4-4-4-4M6 8l-4 4 4 4M14.5 4l-5 16" />,
    },
    {
        title: "Applied AI",
        description: "LLM routing, computer vision and ML research turned into working systems.",
        icon: <path d="M12 3v2M12 19v2M5 12H3M21 12h-2M6.3 6.3 4.9 4.9M19.1 19.1l-1.4-1.4M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" />,
    },
]

const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
    viewport: { once: true, margin: "-60px" },
})

const About = () => {
    return (
        <section id="about" className="section">
            <div className="container-x">
                <SectionHeading index="01" eyebrow="About" title="Engineering with" accent="care & curiosity." />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Bio */}
                    <motion.div {...reveal()} className="card md:col-span-2 md:row-span-2 p-8 md:p-10 overflow-hidden flex flex-col">
                        <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
                        <p className="relative text-lg md:text-xl leading-relaxed text-neutral-200 text-pretty">
                            I'm a software engineer with a background in mobile development, full-stack
                            systems, and applied AI, holding a Master of Engineering in Electrical and
                            Computer Engineering from the University of Toronto.
                        </p>
                        <p className="relative mt-6 leading-relaxed text-neutral-400 text-pretty">
                            I enjoy building scalable products that combine strong engineering foundations with
                            clean, thoughtful user experiences. Beyond product engineering, I've built and researched
                            systems in machine learning, IoT automation, video codecs, and intelligent routing.
                            I'm most motivated by challenging problems, fast iteration, and software that creates
                            real impact.
                        </p>

                        <dl className="relative mt-10 md:mt-auto pt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-white/[0.06]">
                            {facts.map((fact) => (
                                <div key={fact.label}>
                                    <dt className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">{fact.label}</dt>
                                    <dd className="mt-1.5 text-sm text-neutral-200">{fact.value}</dd>
                                </div>
                            ))}
                        </dl>
                    </motion.div>

                    {/* Stats */}
                    <motion.div {...reveal(0.1)} className="card p-8 flex flex-col justify-between gap-6">
                        {stats.map((stat) => (
                            <div key={stat.label} className="flex items-baseline justify-between gap-4 border-b border-white/[0.06] pb-5 last:border-0 last:pb-0">
                                <p className="text-4xl font-semibold tracking-tight text-white">{stat.value}</p>
                                <p className="text-right text-sm text-neutral-500 max-w-[10rem]">{stat.label}</p>
                            </div>
                        ))}
                    </motion.div>

                    {/* Currently */}
                    <motion.div {...reveal(0.2)} className="card p-8 bg-gradient-to-br from-emerald-500/[0.08] to-transparent">
                        <p className="eyebrow">
                            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
                            Currently
                        </p>
                        <p className="mt-4 text-xl font-medium text-white">Mobile Developer Intern</p>
                        <p className="mt-1 text-neutral-400">at Superstars · since 09/2025</p>
                        <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs text-accent">
                            Open to full-time roles
                        </p>
                    </motion.div>

                    {/* Focus areas */}
                    {focusAreas.map((area, i) => (
                        <motion.div key={area.title} {...reveal(0.1 * i)} className="card card-hover group p-8">
                            <span className="grid place-items-center w-11 h-11 rounded-2xl border border-white/10 bg-white/[0.03] text-accent transition-colors group-hover:bg-accent/10">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                    {area.icon}
                                </svg>
                            </span>
                            <h3 className="mt-6 text-lg font-medium text-white">{area.title}</h3>
                            <p className="mt-2 text-sm leading-relaxed text-neutral-400">{area.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default About
