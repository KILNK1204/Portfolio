import HeroText from "./HeroText"
import HeroPhoto from "./HeroPhoto"
import HeroBackground from "./HeroBackground"
import { motion } from "motion/react"

const stack = [
    "Flutter", "Dart", "React", "Next.js", "TypeScript", "Node.js", "Spring Boot",
    "Python", "PyTorch", "TensorFlow", "PostgreSQL", "Firebase", "Docker", "AWS",
]

const Hero = () => {
    return (
        <section id="home" className="relative min-h-screen overflow-hidden flex flex-col">
            <HeroBackground />

            {/* Main content — vertically centered */}
            <div className="relative z-10 flex-1 flex items-center pt-32 pb-16 md:pt-28">
                <div className="container-x flex flex-col md:flex-row items-center justify-between gap-12 lg:gap-20">
                    <HeroText />
                    <HeroPhoto />
                </div>
            </div>

            {/* Tech stack marquee */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.6, duration: 1 }}
                className="relative z-10 border-y border-white/[0.06] bg-white/[0.015] py-5"
            >
                <div className="container-x flex items-center gap-8">
                    <p className="hidden lg:block shrink-0 font-mono text-xs uppercase tracking-[0.2em] text-neutral-500">
                        Tech I work with
                    </p>
                    <div className="flex overflow-hidden mask-fade-x [--gap:3rem] gap-[var(--gap)]">
                        {[0, 1].map((copy) => (
                            <ul
                                key={copy}
                                aria-hidden={copy === 1}
                                className="flex shrink-0 items-center gap-[var(--gap)] animate-marquee"
                            >
                                {stack.map((tech) => (
                                    <li key={tech} className="flex items-center gap-3 whitespace-nowrap text-sm text-neutral-400">
                                        <span className="h-1 w-1 rounded-full bg-accent/60" />
                                        {tech}
                                    </li>
                                ))}
                            </ul>
                        ))}
                    </div>
                </div>
            </motion.div>
        </section>
    )
}

export default Hero
