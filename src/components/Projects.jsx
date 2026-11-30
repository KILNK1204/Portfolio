import { motion } from "motion/react"
import SectionHeading from "./SectionHeading"
import { ArrowUpRightIcon } from "./icons"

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

const ProjectCard = ({ project, index, featured }) => (
    <motion.a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: featured ? 0 : (index % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, margin: "-60px" }}
        className={`card card-hover group flex overflow-hidden p-2 ${featured ? "md:col-span-2 flex-col lg:flex-row" : "flex-col"}`}
    >
        {/* Image */}
        <div className={`relative overflow-hidden rounded-[1.25rem] bg-midnight ${featured ? "aspect-[16/10] lg:aspect-auto lg:w-3/5" : "aspect-[16/10]"}`}>
            <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className={`flex flex-1 flex-col p-6 ${featured ? "lg:p-10 lg:justify-center" : ""}`}>
            <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-neutral-500">
                    {String(index + 1).padStart(2, "0")}{featured && <span className="ml-2 text-accent">· Featured</span>}
                </span>
                <span className="grid place-items-center w-9 h-9 rounded-full border border-white/10 text-neutral-400 transition-all duration-300 group-hover:bg-accent group-hover:border-accent group-hover:text-black group-hover:rotate-45">
                    <ArrowUpRightIcon />
                </span>
            </div>
            <h3 className={`mt-4 font-medium tracking-tight text-white text-balance ${featured ? "text-2xl lg:text-3xl" : "text-xl"}`}>
                {project.title}
            </h3>
            <p className="subtext mt-3 text-sm md:text-[15px]">{project.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                    <span key={tech} className="tag">{tech}</span>
                ))}
            </div>
        </div>
    </motion.a>
)

const Projects = () => {
    return (
        <section id="work" className="section">
            <div className="container-x">
                <SectionHeading
                    index="02"
                    eyebrow="Selected Work"
                    title="Featured"
                    accent="projects."
                    description="A mix of full-stack products, AI systems and research projects I've designed and built."
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {projects.map((project, index) => (
                        <ProjectCard key={project.id} project={project} index={index} featured={index === 0} />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Projects
