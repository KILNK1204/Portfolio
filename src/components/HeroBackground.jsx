import { useEffect, useRef } from "react"
import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react"

// Layered hero backdrop: masked grid, drifting aurora blobs, and a cursor-following spotlight
const HeroBackground = () => {
    const ref = useRef(null)
    const mouseX = useMotionValue(-1000)
    const mouseY = useMotionValue(-1000)
    const x = useSpring(mouseX, { stiffness: 80, damping: 25 })
    const y = useSpring(mouseY, { stiffness: 80, damping: 25 })
    const spotlight = useMotionTemplate`radial-gradient(520px circle at ${x}px ${y}px, rgba(110,231,183,0.09), transparent 70%)`

    useEffect(() => {
        const section = ref.current?.parentElement
        if (!section) return

        const handleMove = (e) => {
            const rect = section.getBoundingClientRect()
            mouseX.set(e.clientX - rect.left)
            mouseY.set(e.clientY - rect.top)
        }
        section.addEventListener("mousemove", handleMove, { passive: true })
        return () => section.removeEventListener("mousemove", handleMove)
    }, [mouseX, mouseY])

    return (
        <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
            {/* Aurora blobs */}
            <div className="absolute -top-40 left-1/2 h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-emerald-500/20 blur-[120px] animate-aurora" />
            <div className="absolute top-1/3 -right-40 h-[28rem] w-[28rem] rounded-full bg-teal-400/10 blur-[120px] animate-aurora [animation-delay:-6s]" />
            <div className="absolute -bottom-20 -left-32 h-[26rem] w-[26rem] rounded-full bg-cyan-500/10 blur-[120px] animate-aurora [animation-delay:-12s]" />

            {/* Grid */}
            <div className="absolute inset-0 bg-grid mask-radial" />

            {/* Spotlight */}
            <motion.div className="absolute inset-0" style={{ background: spotlight }} />

            {/* Fade into the page */}
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-primary" />
        </div>
    )
}

export default HeroBackground
