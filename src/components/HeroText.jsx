import { FlipWords } from './flip-words'
import { motion } from "motion/react"
import { ArrowDownIcon, DownloadIcon, MapPinIcon } from './icons'
import { RESUME_URL, socials } from '../data/socials'

const words = ["scalable", "intelligent", "modern"]

const ease = [0.22, 1, 0.36, 1]
const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
}
const item = {
    hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease } },
}

const HeroText = () => {
    return (
        <motion.div
            variants={container}
            initial="hidden"
            animate="visible"
            className='relative z-10 flex-1 text-center md:text-left'
        >
            {/* Status badge */}
            <motion.div variants={item} className='inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur pl-2 pr-4 py-1.5 text-xs text-neutral-300'>
                <span className='inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-2 py-0.5 text-accent'>
                    <span className='relative flex h-1.5 w-1.5'>
                        <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75' />
                        <span className='relative inline-flex h-1.5 w-1.5 rounded-full bg-accent' />
                    </span>
                    Open to work
                </span>
                <span className='inline-flex items-center gap-1 text-neutral-400'>
                    <MapPinIcon size={12} /> Toronto, Canada
                </span>
            </motion.div>

            <motion.h1
                variants={item}
                className='mt-8 text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-7xl xl:text-[5.25rem] font-semibold tracking-tighter text-balance'
            >
                <span className='block text-white'>Hi, I'm Zhaoheng —</span>
                <span className='block text-neutral-500'>
                    building{' '}
                    <FlipWords
                        words={words}
                        className='text-accent'
                    />
                </span>
                <span className='block text-neutral-500'>software.</span>
            </motion.h1>

            <motion.p variants={item} className='mt-8 max-w-xl mx-auto md:mx-0 text-base md:text-lg text-neutral-400 leading-relaxed text-pretty'>
                Full-stack & mobile engineer working across <span className='text-neutral-200'>Flutter</span>,{' '}
                <span className='text-neutral-200'>React</span> and <span className='text-neutral-200'>applied AI</span>.
                M.Eng graduate from the University of Toronto, currently a Mobile Developer Intern at Superstars and open to full-time roles.
            </motion.p>

            <motion.div variants={item} className='mt-10 flex flex-wrap items-center justify-center md:justify-start gap-3'>
                <a href="#work" className='btn-primary group'>
                    View my work
                    <span className='transition-transform duration-200 group-hover:translate-y-0.5'>
                        <ArrowDownIcon />
                    </span>
                </a>
                <a href={RESUME_URL} download className='btn-ghost'>
                    <DownloadIcon />
                    Download CV
                </a>

                <span className='hidden sm:block mx-2 h-6 w-px bg-white/10' />

                <div className='flex items-center gap-2'>
                    {socials.map(({ label, href, Icon }) => (
                        <a
                            key={label}
                            href={href}
                            aria-label={label}
                            target={href.startsWith('http') ? '_blank' : undefined}
                            rel="noopener noreferrer"
                            className='icon-btn'
                        >
                            <Icon />
                        </a>
                    ))}
                </div>
            </motion.div>
        </motion.div>
    )
}

export default HeroText
