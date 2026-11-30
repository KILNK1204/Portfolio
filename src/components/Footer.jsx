import { socials } from "../data/socials"

const navigation = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#work' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
]

const Footer = () => {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="relative overflow-hidden border-t border-white/[0.06]">
            <div className="container-x pt-16 pb-10">
                <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
                    <div className="max-w-sm">
                        <a href="#home" className="flex items-center gap-2 text-lg font-semibold tracking-tight text-white">
                            <span className="grid place-items-center w-8 h-8 rounded-full bg-gradient-to-br from-emerald-300 to-teal-500 text-black text-xs font-bold">
                                ZL
                            </span>
                            Zhaoheng Li
                        </a>
                        <p className="mt-4 text-sm text-neutral-500 leading-relaxed">
                            Full Stack Developer creating innovative and scalable software solutions.
                        </p>
                    </div>

                    <div className="flex gap-16">
                        <div>
                            <h4 className="eyebrow text-neutral-500 mb-4">Navigate</h4>
                            <ul className="grid grid-cols-2 gap-x-8 gap-y-2">
                                {navigation.map((item) => (
                                    <li key={item.name}>
                                        <a href={item.href} className="text-sm text-neutral-400 hover:text-white transition-colors">
                                            {item.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h4 className="eyebrow text-neutral-500 mb-4">Connect</h4>
                            <div className="flex gap-2">
                                {socials.map(({ label, href, Icon }) => (
                                    <a
                                        key={label}
                                        href={href}
                                        target={href.startsWith('http') ? '_blank' : undefined}
                                        rel="noopener noreferrer"
                                        aria-label={label}
                                        className="icon-btn w-10 h-10"
                                    >
                                        <Icon size={16} />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-14 flex flex-col gap-3 border-t border-white/[0.06] pt-8 text-xs text-neutral-500 md:flex-row md:items-center md:justify-between">
                    <p>&copy; {currentYear} Zhaoheng Li. All rights reserved.</p>
                    <p className="font-mono">Built with React · Tailwind CSS · Motion</p>
                </div>
            </div>

            {/* Oversized wordmark */}
            <p aria-hidden className="pointer-events-none select-none text-center font-semibold tracking-tighter leading-[0.8] text-[22vw] text-transparent bg-clip-text bg-gradient-to-b from-white/[0.07] to-transparent -mb-[4vw]">
                Zhaoheng
            </p>
        </footer>
    )
}

export default Footer
