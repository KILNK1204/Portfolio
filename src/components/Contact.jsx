import { motion } from "motion/react"
import { useState } from "react"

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

    const contactMethods = [
        {
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
            ),
            label: "Email",
            value: "lzh2915317677@gmail.com",
            link: "mailto:lzh2915317677@gmail.com"
        },
        {
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            ),
            label: "LinkedIn",
            value: "linkedin.com/in/zhaoheng-li-646998265",
            link: "https://www.linkedin.com/in/zhaoheng-li-646998265"
        },
        {
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            ),
            label: "GitHub",
            value: "github.com/KILNK1204",
            link: "https://github.com/KILNK1204"
        }
    ]

    const variants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
    }

    return (
        <section id="contact" className="py-28">
            <motion.div
                variants={variants}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="text-center mb-12 px-8"
            >
                <p className="text-emerald-100 font-semibold mb-4 text-sm md:text-base tracking-[0.2em] uppercase">LET'S CONNECT</p>
                <h2 className="text-heading">Get In Touch</h2>
                <p className="subtext mt-4 max-w-2xl mx-auto">
                    Have a project in mind or want to discuss collaboration opportunities? 
                    I'd love to hear from you! Feel free to reach out through any of the channels below.
                </p>
            </motion.div>

            <div className="max-w-5xl mx-auto px-8 sm:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Contact Form */}
                <motion.div
                    variants={variants}
                    initial="hidden"
                    whileInView="visible"
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="p-8 rounded-lg border border-neutral-700 bg-neutral-900/50"
                >
                    <h3 className="text-xl font-bold mb-6">Send me a message</h3>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-2 text-neutral-300">Name</label>
                            <input
                                type="text"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-lg bg-primary border border-neutral-600 focus:border-emerald-100 text-white placeholder-neutral-500 focus:outline-none transition-colors"
                                placeholder="Your name"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2 text-neutral-300">Email</label>
                            <input
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-lg bg-primary border border-neutral-600 focus:border-emerald-100 text-white placeholder-neutral-500 focus:outline-none transition-colors"
                                placeholder="your@email.com"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2 text-neutral-300">Message</label>
                            <textarea
                                name="message"
                                value={form.message}
                                onChange={handleChange}
                                required
                                rows="5"
                                className="w-full px-4 py-3 rounded-lg bg-primary border border-neutral-600 focus:border-emerald-100 text-white placeholder-neutral-500 focus:outline-none resize-none transition-colors"
                                placeholder="Your message..."
                            />
                        </div>
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            type="submit"
                            disabled={isLoading}
                            className="w-full px-6 py-3 rounded-lg bg-emerald-100 text-primary font-semibold hover:bg-emerald-200 disabled:opacity-50 transition-colors"
                        >
                            {isLoading ? 'Sending...' : 'Send Message'}
                        </motion.button>
                        {submitted && (
                            <p className="text-emerald-100 text-sm text-center">
                                Thanks for reaching out! I'll get back to you soon.
                            </p>
                        )}
                    </form>
                </motion.div>

                {/* Contact Methods */}
                <motion.div
                    variants={variants}
                    initial="hidden"
                    whileInView="visible"
                    transition={{ duration: 0.8, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="flex flex-col justify-center space-y-4"
                >
                    <h3 className="text-xl font-bold mb-4">Connect with me</h3>
                    {contactMethods.map((method, index) => (
                        <a
                            key={method.label}
                            href={method.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-4 rounded-lg border border-neutral-700 hover:border-emerald-100 bg-neutral-900/50 hover:bg-neutral-900 transition-all group"
                        >
                            <div className="flex items-center gap-4">
                                <span className="w-10 h-10 flex items-center justify-center rounded-lg bg-emerald-100/10 text-emerald-100 border border-emerald-100/20 group-hover:bg-emerald-100/20 transition-colors flex-shrink-0">
                                    {method.icon}
                                </span>
                                <div>
                                    <p className="text-sm text-neutral-400">{method.label}</p>
                                    <p className="text-white font-semibold group-hover:text-emerald-100 transition-colors">
                                        {method.value}
                                    </p>
                                </div>
                            </div>
                        </a>
                    ))}

                    {/* Quick Stats */}
                    <div className="mt-8 pt-8 border-t border-neutral-700">
                        <p className="text-sm text-neutral-400 mb-3">Typical response time</p>
                        <p className="text-white font-semibold">Within 24 hours</p>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

export default Contact
