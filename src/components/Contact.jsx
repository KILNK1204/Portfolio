import { motion } from "motion/react"
import { useState } from "react"
import { ArrowUpRightIcon } from "./icons"
import { socials } from "../data/socials"

const Contact = () => {
    const [form, setForm] = useState({ name: '', email: '', message: '' })
    const [isLoading, setIsLoading] = useState(false)
    const [submitted, setSubmitted] = useState(false)

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsLoading(true)

        // Simulated form submission - replace with actual backend call
        setTimeout(() => {
            setIsLoading(false)
            setSubmitted(true)
            setForm({ name: '', email: '', message: '' })
            setTimeout(() => setSubmitted(false), 3000)
        }, 1500)
    }

    return (
        <section id="contact" className="section">
            <div className="container-x">
                <motion.div
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    viewport={{ once: true, margin: "-60px" }}
                    className="card overflow-hidden p-6 sm:p-10 lg:p-14"
                >
                    {/* Glow + grid */}
                    <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-emerald-500/15 blur-[100px]" />
                    <div className="pointer-events-none absolute inset-0 bg-grid opacity-50 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />

                    <div className="relative grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-16">
                        {/* Intro + channels */}
                        <div className="flex flex-col">
                            <p className="eyebrow mb-5">
                                <span className="text-neutral-500">05</span>
                                <span className="h-px w-6 bg-accent/40" />
                                Contact
                            </p>
                            <h2 className="text-heading">
                                Let's build something <span className="text-gradient">together.</span>
                            </h2>
                            <p className="subtext mt-5 max-w-md">
                                I'm open to full-time roles in mobile, full-stack, and AI engineering.
                                Have an opportunity or a project in mind? I typically reply within 24 hours.
                            </p>

                            <div className="mt-10 space-y-2 lg:mt-auto lg:pt-10">
                                {socials.map(({ label, value, href, Icon }) => (
                                    <a
                                        key={label}
                                        href={href}
                                        target={href.startsWith('http') ? '_blank' : undefined}
                                        rel="noopener noreferrer"
                                        className="group flex items-center gap-4 rounded-2xl border border-transparent p-3 -mx-3 transition-colors hover:border-white/[0.07] hover:bg-white/[0.03]"
                                    >
                                        <span className="grid place-items-center w-11 h-11 shrink-0 rounded-xl border border-white/10 bg-white/[0.03] text-neutral-300 transition-colors group-hover:text-accent group-hover:border-accent/40">
                                            <Icon />
                                        </span>
                                        <div className="min-w-0 flex-1">
                                            <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">{label}</p>
                                            <p className="truncate text-neutral-200 group-hover:text-white">{value}</p>
                                        </div>
                                        <span className="text-neutral-600 transition-all duration-200 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                                            <ArrowUpRightIcon />
                                        </span>
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="rounded-3xl border border-white/[0.07] bg-primary/60 backdrop-blur p-6 sm:p-8 flex flex-col gap-5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <label className="block">
                                    <span className="block text-sm text-neutral-400 mb-2">Name</span>
                                    <input
                                        type="text"
                                        name="name"
                                        value={form.name}
                                        onChange={handleChange}
                                        required
                                        className="field-input"
                                        placeholder="Your name"
                                    />
                                </label>
                                <label className="block">
                                    <span className="block text-sm text-neutral-400 mb-2">Email</span>
                                    <input
                                        type="email"
                                        name="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        required
                                        className="field-input"
                                        placeholder="you@email.com"
                                    />
                                </label>
                            </div>
                            <label className="flex flex-1 flex-col">
                                <span className="block text-sm text-neutral-400 mb-2">Message</span>
                                <textarea
                                    name="message"
                                    value={form.message}
                                    onChange={handleChange}
                                    required
                                    rows="6"
                                    className="field-input flex-1 min-h-36 resize-none"
                                    placeholder="Tell me about your project..."
                                />
                            </label>
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="btn-primary w-full h-12 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isLoading ? 'Sending...' : 'Send message'}
                                {!isLoading && <ArrowUpRightIcon />}
                            </button>
                            {submitted && (
                                <motion.p
                                    initial={{ opacity: 0, y: 4 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-accent text-sm text-center"
                                >
                                    Thanks for reaching out! I'll get back to you soon.
                                </motion.p>
                            )}
                        </form>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

export default Contact
