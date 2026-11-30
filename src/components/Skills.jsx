import { motion } from "motion/react"
import SectionHeading from "./SectionHeading"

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

const Skills = () => {
    return (
        <section id="skills" className="section">
            <div className="container-x">
                <SectionHeading
                    index="03"
                    eyebrow="Toolkit"
                    title="Skills &"
                    accent="expertise."
                    description="I focus on building scalable software across mobile, full-stack, and AI-driven systems — always learning, always building."
                />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {skillCategories.map((category, categoryIndex) => (
                        <motion.div
                            key={category.category}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: (categoryIndex % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                            viewport={{ once: true, margin: "-60px" }}
                            className="card card-hover p-7"
                        >
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-lg font-medium text-white">{category.category}</h3>
                                <span className="font-mono text-xs text-neutral-600">
                                    {String(category.skills.length).padStart(2, "0")}
                                </span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {category.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.07] text-neutral-300 text-sm transition-colors duration-200 hover:border-accent/40 hover:text-accent hover:bg-accent/[0.06]"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Skills
