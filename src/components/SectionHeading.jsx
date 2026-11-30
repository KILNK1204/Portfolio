import { motion } from "motion/react"

// Shared section header: mono index + eyebrow, then a heading with an optional gradient accent word
const SectionHeading = ({ index, eyebrow, title, accent, description, align = "left" }) => {
    const centered = align === "center"

    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, margin: "-80px" }}
            className={`mb-14 md:mb-16 ${centered ? "text-center mx-auto max-w-2xl" : "max-w-3xl"}`}
        >
            <p className="eyebrow mb-5">
                <span className="text-neutral-500">{index}</span>
                <span className="h-px w-6 bg-accent/40" />
                {eyebrow}
            </p>
            <h2 className="text-heading">
                {title} {accent && <span className="text-gradient">{accent}</span>}
            </h2>
            {description && <p className={`subtext mt-5 max-w-xl ${centered ? "mx-auto" : ""}`}>{description}</p>}
        </motion.div>
    )
}

export default SectionHeading
