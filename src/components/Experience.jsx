import { motion } from "motion/react"

const Experience = () => {
    const experiences = [
        {
            id: 1,
            role: "Mobile Developer Intern",
            company: "Superstars",
            duration: "09/2025 - Present",
            description:
                "Own Android code quality and production Flutter delivery for a social/professional networking platform, reviewing PRs, enforcing release gates, and leading cross-component incident triage to improve release stability and UX consistency.",
            highlights: ["Flutter", "Dart", "BLoC", "REST APIs", "Code Review", "Release Quality"]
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
                "Conducted robustness testing for a CNN-based time-to-accident prediction model in autonomous driving by simulating real-world weather perturbations such as snow, fog, and frost across multiple severity levels.",
            highlights: ["Python", "CNNs", "Computer Vision", "Robustness Testing", "Autonomous Driving"]
        }
    ]

    const education = [
        {
            id: 1,
            degree: "Master of Engineering in Electrical and Computer Engineering",
            school: "University of Toronto",
            year: "09/2024 - Present",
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

    const variants = {
        hidden: { opacity: 0, x: -20 },
        visible: { opacity: 1, x: 0 },
    }

    return (
        <section id="experience" className="py-28">
            <div className="max-w-[90rem] mx-auto px-8 sm:px-12 lg:px-20 w-full">
                <motion.div
                    variants={variants}
                    initial="hidden"
                    whileInView="visible"
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="mb-6"
                >
                    <p className="text-emerald-100 font-semibold tracking-[0.2em] uppercase mb-3 text-sm md:text-base">
                        MY JOURNEY
                    </p>
                    <h2 className="text-heading">Experience & Education</h2>
                </motion.div>

                <div className="w-full">
                    <div className="mb-16">
                        <h3 className="text-2xl font-bold mb-8 text-emerald-100">Work Experience</h3>
                        <div className="space-y-6">
                            {experiences.map((exp, index) => (
                                <motion.div
                                    key={exp.id}
                                    variants={variants}
                                    initial="hidden"
                                    whileInView="visible"
                                    transition={{ duration: 0.8, delay: index * 0.15 }}
                                    viewport={{ once: true }}
                                    className="p-6 rounded-lg border border-neutral-700 hover:border-emerald-100 bg-neutral-900/50 transition-all hover:bg-neutral-900/70"
                                >
                                    <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-3">
                                        <div>
                                            <h4 className="text-xl font-bold text-white">{exp.role}</h4>
                                            <p className="text-emerald-100 font-semibold">{exp.company}</p>
                                        </div>
                                        <p className="text-neutral-400 text-sm md:text-right mt-2 md:mt-0">{exp.duration}</p>
                                    </div>
                                    <p className="text-neutral-300 mb-4 text-sm md:text-base">{exp.description}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {exp.highlights.map((highlight) => (
                                            <span
                                                key={highlight}
                                                className="text-xs px-3 py-1 rounded-full bg-emerald-900/30 text-emerald-200 border border-emerald-700/50"
                                            >
                                                {highlight}
                                            </span>
                                        ))}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-2xl font-bold mb-8 text-emerald-100">Education</h3>
                        <div className="space-y-6">
                            {education.map((edu, index) => (
                                <motion.div
                                    key={edu.id}
                                    variants={variants}
                                    initial="hidden"
                                    whileInView="visible"
                                    transition={{ duration: 0.8, delay: (experiences.length + index) * 0.15 }}
                                    viewport={{ once: true }}
                                    className="p-6 rounded-lg border border-neutral-700 hover:border-emerald-100 bg-neutral-900/50 transition-all hover:bg-neutral-900/70"
                                >
                                    <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-3">
                                        <div>
                                            <h4 className="text-xl font-bold text-white">{edu.degree}</h4>
                                            <p className="text-emerald-100 font-semibold">{edu.school}</p>
                                        </div>
                                        <p className="text-neutral-400 text-sm md:text-right mt-2 md:mt-0">{edu.year}</p>
                                    </div>
                                    <p className="text-neutral-300 text-sm md:text-base">{edu.details}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Experience
