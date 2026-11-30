import { motion } from "motion/react"
import SectionHeading from "./SectionHeading"

const experiences = [
    {
        id: 1,
        role: "Mobile Developer Intern",
        company: "Superstars · New York, USA (Remote)",
        duration: "09/2025 - Present",
        description:
            "Deliver features across Jobs, Talent/Gigs, My Career, and Network for a production recruiting platform using Flutter/Dart, BLoC, and REST APIs, supporting job posting, applicant management, talent discovery, and connection workflows.",
        points: [
            "Refactored shared card and detail components across live listings and edit previews, keeping designs consistent while preserving unsaved changes and owner-specific actions.",
            "Hardened connection workflows with optimistic updates, failure rollback, stable list-item identities, and cached profile metadata, resolving state-transition crashes and duplicate requests.",
            "Reduced redundant network requests through caching; implemented authenticated app-version checks with Google Play and App Store update routing, and improved FCM notification handling.",
            "Added Flutter widget and regression tests for connection states, applicant workflows, edit previews, and navigation, validated with Dart static analysis and Postman.",
        ],
        highlights: ["Flutter", "Dart", "BLoC", "REST APIs", "Firebase Cloud Messaging", "Widget Testing"]
    },
    {
        id: 2,
        role: "Research Assistant",
        company: "Western University",
        duration: "09/2023 - 04/2024",
        description:
            "Built and evaluated logistic regression models to predict U.S. House committee chair succession using historical rank, fundraising, and hybrid feature sets across 100+ congressional sessions, then applied XAI methods to compare feature importance shifts over time.",
        highlights: ["Python", "Machine Learning", "Logistic Regression", "SHAP", "LIME"]
    },
    {
        id: 3,
        role: "Research Assistant",
        company: "Intelligent Data Science Lab, Western University",
        duration: "04/2023 - 10/2023",
        description:
            "Evaluated the robustness of a time-to-accident prediction model for autonomous driving using Python, PyTorch, and a black-box testing framework.",
        points: [
            "Generated snow, fog, frost, and contrast perturbations across five severity levels.",
            "Combined model testing with SSIM analysis to identify severity level 3 as a critical robustness threshold and document failure cases.",
        ],
        highlights: ["Python", "PyTorch", "SSIM", "Robustness Testing", "Autonomous Driving"]
    }
]

const education = [
    {
        id: 1,
        degree: "Master of Engineering in Electrical and Computer Engineering",
        school: "University of Toronto",
        year: "09/2024 - 06/2026",
        details: "CGPA: 3.75/4.00"
    },
    {
        id: 2,
        degree: "Honours Bachelor of Science in Computer Science",
        school: "Western University",
        year: "09/2020 - 06/2024",
        details: "CGPA: 3.88/4.00 · Graduated with Distinction (Dean’s Honour List 2021 - 2024)"
    }
]

const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
    viewport: { once: true, margin: "-60px" },
})

const Experience = () => {
    return (
        <section id="experience" className="section">
            <div className="container-x">
                <SectionHeading index="04" eyebrow="Journey" title="Experience &" accent="education." />

                {/* Work timeline */}
                <div className="relative">
                    <div className="absolute left-[7px] md:left-[calc(13rem+7px)] top-2 bottom-2 w-px bg-gradient-to-b from-accent/50 via-white/10 to-transparent" />

                    <div className="space-y-4">
                        {experiences.map((exp, index) => (
                            <motion.div
                                key={exp.id}
                                {...reveal(index * 0.08)}
                                className="relative grid md:grid-cols-[13rem_1fr] gap-3 md:gap-0 pl-8 md:pl-0"
                            >
                                <p className="md:pt-8 md:pr-10 md:text-right font-mono text-xs text-neutral-500">{exp.duration}</p>

                                {/* Dot */}
                                <span className={`absolute left-0 top-0.5 md:left-[13rem] md:top-8 grid place-items-center w-[15px] h-[15px] rounded-full border ${index === 0 ? "border-accent/60 bg-accent/20" : "border-white/20 bg-primary"}`}>
                                    <span className={`w-[5px] h-[5px] rounded-full ${index === 0 ? "bg-accent" : "bg-neutral-500"}`} />
                                </span>

                                <div className="md:ml-10 card card-hover p-6 md:p-8">
                                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                                        <h3 className="text-xl font-medium text-white">{exp.role}</h3>
                                        {index === 0 && (
                                            <span className="rounded-full bg-accent/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent">Now</span>
                                        )}
                                    </div>
                                    <p className="mt-1 text-neutral-400">{exp.company}</p>
                                    <p className="subtext mt-4">{exp.description}</p>
                                    {exp.points && (
                                        <ul className="mt-4 space-y-2">
                                            {exp.points.map((point) => (
                                                <li key={point} className="flex gap-3 text-sm leading-relaxed text-neutral-400">
                                                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/70" />
                                                    {point}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                    <div className="mt-5 flex flex-wrap gap-2">
                                        {exp.highlights.map((highlight) => (
                                            <span key={highlight} className="tag">{highlight}</span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Education */}
                <div className="mt-20 md:pl-[13rem]">
                    <h3 className="eyebrow mb-6 md:ml-10">Education</h3>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:ml-10">
                        {education.map((edu, index) => (
                            <motion.div key={edu.id} {...reveal(index * 0.08)} className="card card-hover p-6 md:p-8 flex flex-col">
                                <p className="font-mono text-xs text-neutral-500">{edu.year}</p>
                                <h4 className="mt-3 text-lg font-medium text-white text-balance">{edu.degree}</h4>
                                <p className="mt-1 text-neutral-400">{edu.school}</p>
                                <p className="mt-auto pt-5 text-sm text-accent/90">{edu.details}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Experience
