import HeroText from "./HeroText"
import HeroPhoto from "./HeroPhoto"
import BubbleBackgroundAnimated from "./BubbleBackgroundAnimated"
import { motion } from "motion/react"

const Hero = () => {
    return (
        <section id="home" className="relative min-h-screen overflow-hidden">
            <BubbleBackgroundAnimated className="absolute inset-0" interactive>
                <div className="relative z-10 min-h-screen flex flex-col">
                    {/* Main content — vertically centered */}
                    <div className="flex-1 flex items-center">
                        <div className="w-full max-w-[90rem] mx-auto px-8 sm:px-12 lg:px-20 flex flex-col md:flex-row items-center justify-between gap-10">
                            <HeroText />
                            <HeroPhoto />
                        </div>
                    </div>

                    {/* Scroll indicator */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 2.8, duration: 1 }}
                        className="flex justify-center pb-8"
                    >
                        <a href="#about" className="flex flex-col items-center gap-2 text-neutral-500 hover:text-neutral-300 transition-colors">
                            <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
                            <motion.div
                                animate={{ y: [0, 8, 0] }}
                                transition={{ duration: 1.8, ease: "easeInOut", repeat: Infinity }}
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="6 9 12 15 18 9" />
                                </svg>
                            </motion.div>
                        </a>
                    </motion.div>
                </div>
            </BubbleBackgroundAnimated>
        </section>
    )
}

export default Hero