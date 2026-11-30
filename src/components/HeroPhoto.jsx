import { motion } from "motion/react"

const FloatingChip = ({ className, delay, children }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`absolute z-20 ${className}`}
    >
        <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 5, ease: "easeInOut", repeat: Infinity, delay }}
            className="flex items-center gap-3 rounded-2xl border border-white/10 bg-primary/70 backdrop-blur-xl px-4 py-3 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.9)]"
        >
            {children}
        </motion.div>
    </motion.div>
)

const HeroPhoto = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex-shrink-0 order-first md:order-none"
        >
            {/* Ambient glow */}
            <div className="absolute inset-8 rounded-full bg-emerald-400/20 blur-[90px]" />

            {/* Card with gradient border */}
            <div className="relative rounded-[2rem] p-px bg-gradient-to-b from-white/20 via-white/5 to-white/0">
                <div className="relative w-56 h-64 sm:w-72 sm:h-80 lg:w-[22rem] lg:h-[26rem] overflow-hidden rounded-[calc(2rem-1px)] bg-gradient-to-b from-emerald-950 via-midnight to-primary">
                    <div className="absolute inset-0 bg-grid opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />
                    <div className="absolute left-1/2 top-1/3 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/25 blur-3xl" />
                    <img
                        src="/assets/selfie.png"
                        alt="Zhaoheng Li"
                        className="absolute inset-x-0 bottom-0 mx-auto w-[92%] object-contain object-bottom drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-primary/80 to-transparent" />
                </div>
            </div>

            <FloatingChip delay={1.2} className="hidden md:block -left-16 top-14">
                <span className="grid place-items-center w-9 h-9 rounded-xl bg-accent/10 text-accent">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" /><path d="M12 18h.01" /></svg>
                </span>
                <div className="text-left">
                    <p className="text-sm font-medium text-white leading-tight">Mobile Dev Intern</p>
                    <p className="text-xs text-neutral-500 font-mono mt-0.5">@ Superstars</p>
                </div>
            </FloatingChip>

            <FloatingChip delay={1.4} className="hidden md:block -right-10 bottom-16">
                <span className="grid place-items-center w-9 h-9 rounded-xl bg-accent/10 text-accent">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" /><path d="M22 10v6" /><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" /></svg>
                </span>
                <div className="text-left">
                    <p className="text-sm font-medium text-white leading-tight">M.Eng, ECE</p>
                    <p className="text-xs text-neutral-500 font-mono mt-0.5">University of Toronto</p>
                </div>
            </FloatingChip>
        </motion.div>
    )
}

export default HeroPhoto
