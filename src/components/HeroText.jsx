import { FlipWords } from './flip-words'
import { motion } from "motion/react"



const HeroText = () => {

    const words = ["Innovative", "Modern", "Scalable"]
    const variants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
    }


    return (
        <div className='z-10 text-center md:text-left'>
            {/* Desktop */}
            <div className='flex-col hidden md:flex'>
                {/* Subtle label */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                    className='text-sm font-medium tracking-[0.3em] uppercase text-emerald-100/70 mb-4'
                >
                    Full Stack Developer
                </motion.p>

                <motion.h1
                    variants={variants}
                    initial="hidden"
                    animate="visible"
                    transition={{ delay: 1, duration: 0.6 }}
                    className='text-7xl font-bold pb-2 leading-tight'
                >
                    Hi, I'm Zhaoheng Li
                </motion.h1>

                <div className='flex flex-col items-start gap-1'>
                    <motion.p
                        variants={variants}
                        initial="hidden"
                        animate="visible"
                        transition={{ delay: 1.2, duration: 0.6 }}
                        className='text-4xl font-normal text-neutral-400'
                    >
                        A Developer
                    </motion.p>

                    <motion.p
                        variants={variants}
                        initial="hidden"
                        animate="visible"
                        transition={{ delay: 1.3, duration: 0.6 }}
                        className='text-4xl font-normal text-neutral-400'
                    >
                        Aiming to Create
                    </motion.p>

                    <motion.div
                        variants={variants}
                        initial="hidden"
                        animate="visible"
                        transition={{ delay: 1.5, duration: 0.6 }}
                    >
                        <FlipWords
                            words={words}
                            className='font-black text-7xl text-emerald-100'
                        />
                    </motion.div>

                    <motion.p
                        variants={variants}
                        initial="hidden"
                        animate="visible"
                        transition={{ delay: 1.7, duration: 0.6 }}
                        className='text-4xl font-normal text-neutral-400'
                    >
                        Software Solutions
                    </motion.p>
                </div>

                {/* Social icons + Download CV */}
                <motion.div
                    variants={variants}
                    initial="hidden"
                    animate="visible"
                    transition={{ delay: 2, duration: 0.6 }}
                    className='flex items-center gap-4 mt-10'
                >
                    {/* Social icon buttons */}
                    <div className='flex items-center gap-3'>
                        <a
                            href="mailto:lzh2915317677@gmail.com"
                            className='w-11 h-11 rounded-full border border-neutral-600 flex items-center justify-center text-neutral-300 hover:border-emerald-100 hover:text-emerald-100 hover:bg-emerald-100/10 transition-all duration-200'
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                        </a>
                        <a
                            href="https://github.com/KILNK1204"
                            target="_blank"
                            rel="noopener noreferrer"
                            className='w-11 h-11 rounded-full border border-neutral-600 flex items-center justify-center text-neutral-300 hover:border-emerald-100 hover:text-emerald-100 hover:bg-emerald-100/10 transition-all duration-200'
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                        </a>
                        <a
                            href="https://www.linkedin.com/in/zhaoheng-li-646998265"
                            target="_blank"
                            rel="noopener noreferrer"
                            className='w-11 h-11 rounded-full border border-neutral-600 flex items-center justify-center text-neutral-300 hover:border-emerald-100 hover:text-emerald-100 hover:bg-emerald-100/10 transition-all duration-200'
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                        </a>
                    </div>

                    {/* Download CV button */}
                    <a
                        href="/resume_0421_version2.pdf"
                        download
                        className='px-6 py-2.5 rounded-full bg-emerald-100 text-primary font-semibold text-sm hover:bg-emerald-200 transition-all duration-200 flex items-center gap-2'
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                        Download CV
                    </a>
                </motion.div>
            </div>

            {/* Mobile */}
            <div className='flex- flex-col space-y-6 md:hidden'>
                <motion.p 
                    variants={variants}
                    initial="hidden"
                    animate="visible"
                    transition={{ delay: 1 }}
                    className='text-4xl font-medium'
                >
                    Hi, I'm Zhaoheng
                </motion.p>

                <div>
                    <motion.p 
                        variants={variants}
                        initial="hidden"
                        animate="visible"
                        transition={{ delay: 1.2 }}
                        className='text-5xl font-black text-neutral-300'
                    >
                        Building
                    </motion.p>

                    <motion.div
                        variants={variants}
                        initial="hidden"
                        animate="visible"
                        transition={{ delay: 1.4 }}
                    >
                        <FlipWords
                            words={words}
                            className='font-bold text-6xl text-emerald-100'
                        />
                    </motion.div>

                    <motion.p 
                        variants={variants}
                        initial="hidden"
                        animate="visible"
                        transition={{ delay: 1.7 }}
                        className='text-4xl font-black text-neutral-300'
                    >
                        Applications
                    </motion.p>
                </div>

                {/* Mobile Social icons + Download CV */}
                <motion.div
                    variants={variants}
                    initial="hidden"
                    animate="visible"
                    transition={{ delay: 2, duration: 0.6 }}
                    className='flex items-center gap-4 mt-10'
                >
                    <div className='flex items-center gap-3'>
                        <a href="mailto:lzh2915317677@gmail.com" className='w-10 h-10 rounded-full border border-neutral-600 flex items-center justify-center text-neutral-300 hover:border-emerald-100 hover:text-emerald-100 transition-all'>
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                        </a>
                        <a href="https://github.com/KILNK1204" target="_blank" rel="noopener noreferrer" className='w-10 h-10 rounded-full border border-neutral-600 flex items-center justify-center text-neutral-300 hover:border-emerald-100 hover:text-emerald-100 transition-all'>
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                        </a>
                        <a href="https://www.linkedin.com/in/zhaoheng-li-646998265" target="_blank" rel="noopener noreferrer" className='w-10 h-10 rounded-full border border-neutral-600 flex items-center justify-center text-neutral-300 hover:border-emerald-100 hover:text-emerald-100 transition-all'>
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                        </a>
                    </div>
                    <a href="/resume_0421_version2.pdf" download className='px-6 py-2.5 rounded-full bg-emerald-100 text-primary font-semibold text-sm hover:bg-emerald-200 transition-all flex items-center gap-2'>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                        Download CV
                    </a>
                </motion.div>
            </div>
        </div>
    )
}

export default HeroText