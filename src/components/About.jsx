import { motion } from "motion/react"

const About = () => {
    const variants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
    }

    return (
        <section id="about" className="py-28">
            <div className="max-w-[90rem] mx-auto px-8 sm:px-12 lg:px-20">
                <motion.div
                    variants={variants}
                    initial="hidden"
                    whileInView="visible"
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="mb-6 text-center"
                >
                    <p className="text-emerald-100 font-semibold tracking-[0.2em] uppercase mb-3 text-sm md:text-base">
                        Get To Know Me
                    </p>
                    <h2 className="text-heading leading-tight">About Me</h2>
                </motion.div>

                <motion.div
                    variants={variants}
                    initial="hidden"
                    whileInView="visible"
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="mx-auto max-w-2xl"
                >
                    <p className="w-full max-w-none indent-8 text-base md:text-lg leading-8 text-neutral-300">
                        I'm a software engineer with a background in mobile development, full-stack
                        systems, and applied AI, currently pursuing a Master of Engineering in
                        Electrical and Computer Engineering at the University of Toronto. I enjoy
                        building scalable products that combine strong engineering foundations with
                        clean, thoughtful user experiences.
                    </p>

                    <p className="mt-5 w-full max-w-none indent-8 text-base md:text-lg leading-8 text-neutral-300">
                        In my current role as Lead Mobile Developer at Superstars, I contribute to
                        production Flutter features, release quality, and cross-functional delivery.
                        Beyond product engineering, I’ve built and researched systems in machine
                        learning, IoT automation, video codecs, and intelligent routing. I’m most
                        motivated by challenging problems, fast iteration, and software that creates
                        real impact.
                    </p>
                </motion.div>

                <motion.div
                    variants={variants}
                    initial="hidden"
                    whileInView="visible"
                    transition={{ duration: 0.8, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6"
                >
                    <div className="rounded-2xl border border-neutral-800 bg-neutral-900/40 p-6 hover:border-emerald-100/60 hover:-translate-y-1 transition-all duration-300">
                        <p className="text-3xl font-bold text-emerald-100">2+</p>
                        <p className="text-neutral-400 text-sm mt-2">Years of Industry Experience</p>
                    </div>

                    <div className="rounded-2xl border border-neutral-800 bg-neutral-900/40 p-6 hover:border-emerald-100/60 hover:-translate-y-1 transition-all duration-300">
                        <p className="text-3xl font-bold text-emerald-100">11+</p>
                        <p className="text-neutral-400 text-sm mt-2">Production & Academic Projects</p>
                    </div>

                    <div className="rounded-2xl border border-neutral-800 bg-neutral-900/40 p-6 hover:border-emerald-100/60 hover:-translate-y-1 transition-all duration-300">
                        <p className="text-3xl font-bold text-emerald-100">3.75+</p>
                        <p className="text-neutral-400 text-sm mt-2">Graduate GPA at U of T</p>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

export default About