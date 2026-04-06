import { motion } from "motion/react"

const Projects = () => {
    const projects = [
                        {
                            id: 1,
                            title: "Adaptive Semantic Routing for Multi-Agent Systems",
                            description:
                                "A multi-agent LLM routing system that dynamically dispatches queries to domain-specialized agents using semantic similarity, adaptive performance weighting, and LLM-based meta classification.",
                            technologies: ["Python", "LLMs", "Ollama", "SentenceTransformers", "AI Systems"],
                            image: "/assets/multi-agent.png",
                            link: "https://github.com/KILNK1204/Adaptive-Semantic-Routing-for-Multi-Agent-Systems"
                        },
                        {
                            id: 2,
                            title: "Modular Video Codec with Advanced Features",
                            description:
                                "A modular Python video encoder/decoder supporting multi-reference frames, intra/inter prediction, variable block sizes with RD optimization, and fractional motion estimation achieving ~60 FPS encoding.",
                            technologies: ["Python", "Computer Vision", "Video Coding", "Parallel Computing"],
                            image: "/assets/codec.png",
                            link: "https://github.com/KILNK1204/Modular-Video-Codec-with-Advanced-Features"
                        },
                        {
                            id: 3,
                            title: "Intelligent Waste Bin with CNN & IoT",
                            description:
                                "Edge AI waste-sorting system using CNN image classification and cloud-based model inference integrated with IoT sensors and microcontrollers for automated recycling categorization.",
                            technologies: ["Python", "TensorFlow", "IoT", "Edge AI", "Embedded Systems"],
                            image: "/assets/iot.png",
                            link: "https://github.com/KILNK1204/IoT-and-AI-Based-Waste-Sorting-System"
                        },
                        {
                            id: 4,
                            title: "Toronto Tourism Route Optimization",
                            description:
                                "Graph-based routing system that identifies scenic tourist paths using traffic and attraction datasets with bio-inspired optimization algorithms and real-world spatial data.",
                            technologies: ["Python", "Graph Algorithms", "Optimization", "Data Analysis"],
                            image: "/assets/route.webp",
                            link: "https://github.com/KILNK1204/Optimization-of-Walking-Routes-for-Tourists-in-Downtown-Toronto-Using-Genetic-Algorithms"
                        },
                        {
                            id: 5,
                            title: "Baldur's Gate 3 Quest Tracker",
                            description:
                                "Full-stack web app for tracking BG3 quest progress across multiple characters and save files, featuring quest dependency visualization, conflict detection, AI-powered guidance via Google Gemini, and cloud export/import with AWS S3.",
                            technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "AWS S3", "Google Gemini"],
                            image: "/assets/bg3.png",
                            link: "https://baldur-s-gate-3-quest-tracker.vercel.app/"
                        }
                    ]

    const variants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
    }

    return (
        <section id="work" className="py-28">
            <div className="max-w-[90rem] mx-auto px-8 sm:px-12 lg:px-20 w-full">
            <motion.div
                variants={variants}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="mb-6"
            >
                <p className="text-emerald-100 font-semibold tracking-[0.2em] uppercase mb-3 text-sm md:text-base">MY PORTFOLIO</p>
                <h2 className="text-heading">Featured Projects</h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {projects.map((project, index) => (
                    <motion.div
                        key={project.id}
                        variants={variants}
                        initial="hidden"
                        whileInView="visible"
                        transition={{ duration: 0.8, delay: index * 0.2 }}
                        viewport={{ once: true }}
                        className="group relative rounded-xl overflow-hidden bg-neutral-900 border border-neutral-700 hover:border-emerald-100 transition-all duration-300"
                    >
                        {/* Project Image */}
                        <div className="relative h-48 md:h-64 overflow-hidden bg-gradient-to-br from-emerald-900/20 to-primary">
                            <img
                                src={project.image}
                                alt={project.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                        </div>

                        {/* Project Content */}
                        <div className="p-6">
                            <h3 className="text-xl font-bold mb-2 group-hover:text-emerald-100 transition-colors">
                                {project.title}
                            </h3>
                            <p className="subtext mb-4 text-sm">
                                {project.description}
                            </p>

                            {/* Technologies */}
                            <div className="flex flex-wrap gap-2 mb-4">
                                {project.technologies.map((tech) => (
                                    <span
                                        key={tech}
                                        className="text-xs px-3 py-1 rounded-full bg-emerald-900/30 text-emerald-200 border border-emerald-700/50"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            {/* Link */}
                            <a
                                href={project.link} target="_blank" rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-emerald-100 hover:text-white transition-colors text-sm font-semibold"
                            >
                                View Project
                                <img src="/assets/arrow-right.svg" alt="arrow" className="w-4 h-4" />
                            </a>
                        </div>
                    </motion.div>
                ))}
            </div>
            </div>
        </section>
    )
}

export default Projects
