import { motion } from "motion/react"

const Skills = () => {
    const skillCategories = [
        {
            category: "Languages",
            skills: [
                "Python",
                "Dart",
                "Java",
                "JavaScript",
                "TypeScript",
                "C++",
                "SQL",
                "HTML/CSS",
                "Bash"
            ]
        },
        {
            category: "Mobile & Frontend",
            skills: [
                "Flutter",
                "React",
                "Next.js",
                "Tailwind CSS",
                "Responsive Design",
                "UI/UX Implementation"
            ]
        },
        {
            category: "Backend & Databases",
            skills: [
                "Node.js",
                "Express.js",
                "Spring Boot",
                "REST APIs",
                "Firebase",
                "PostgreSQL",
                "MongoDB",
                "MySQL"
            ]
        },
        {
            category: "AI / ML & Systems",
            skills: [
                "PyTorch",
                "TensorFlow",
                "Scikit-learn",
                "LLMs",
                "Ollama",
                "IoT Systems",
                "Computer Vision",
                "Edge AI"
            ]
        },
        {
            category: "Tools & Cloud",
            skills: [
                "Git",
                "GitHub",
                "Docker",
                "Linux",
                "AWS",
                "Postman",
                "Android Studio",
                "VS Code"
            ]
        },
        {
            category: "Engineering Focus",
            skills: [
                "Mobile App Development",
                "Full-Stack Development",
                "Applied AI",
                "System Design",
                "API Integration",
                "Debugging",
                "Performance Optimization",
                "Cross-Functional Collaboration"
            ]
        }
    ]

    const variants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
    }

    return (
        <section id="skills" className="py-28">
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
                        Technical Skills
                    </p>
                    <h2 className="text-heading">Skills & Expertise</h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {skillCategories.map((category, categoryIndex) => (
                        <motion.div
                            key={category.category}
                            variants={variants}
                            initial="hidden"
                            whileInView="visible"
                            transition={{ duration: 0.8, delay: categoryIndex * 0.12 }}
                            viewport={{ once: true }}
                            className="p-6 rounded-xl border border-neutral-700 hover:border-emerald-100 bg-neutral-900/50 transition-all hover:bg-neutral-900"
                        >
                            <h3 className="text-lg font-bold mb-4 text-emerald-100">
                                {category.category}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {category.skills.map((skill) => (
                                    <motion.span
                                        key={skill}
                                        whileHover={{ scale: 1.05 }}
                                        className="px-4 py-2 rounded-full bg-primary border border-neutral-600 text-neutral-300 text-sm hover:border-emerald-100 hover:text-emerald-100 cursor-pointer transition-all"
                                    >
                                        {skill}
                                    </motion.span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    variants={variants}
                    initial="hidden"
                    whileInView="visible"
                    transition={{ duration: 0.8, delay: 0.6 }}
                    viewport={{ once: true }}
                    className="mt-12 p-8 rounded-xl bg-gradient-to-r from-emerald-900/20 to-royal/20 border border-neutral-700 w-full text-center"
                >
                    <p className="text-neutral-300 mb-2">
                        I focus on building scalable software across mobile, full-stack, and AI-driven systems.
                    </p>
                    <p className="text-emerald-100 font-semibold">
                        Always learning, always building, and always ready for the next challenge
                    </p>
                </motion.div>
            </div>
        </section>
    )
}

export default Skills