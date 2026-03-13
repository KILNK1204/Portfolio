import { motion } from "motion/react"

const HeroPhoto = () => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            whileHover={{ scale: 1.04 }}
            transition={{ type: "spring", stiffness: 120, damping: 20, delay: 1.5 }}
            className="relative hidden md:flex items-center justify-center flex-shrink-0 self-center"
        >
            {/* Ambient glow */}
            <div className="absolute w-[420px] h-[420px] rounded-full bg-emerald-500/10 blur-[80px]" />

            {/* Circular frame */}
            <div className="relative z-10 w-[380px] h-[380px] rounded-full">
                {/* Glowing ring */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-emerald-400/30 via-emerald-500/20 to-emerald-600/10 p-[2px]">
                    <div className="w-full h-full rounded-full bg-primary/80" />
                </div>

                {/* Photo */}
                <img
                    src="/assets/selfie.png"
                    alt="Zhaoheng Li"
                    className="absolute inset-0 w-full h-full rounded-full object-cover object-top"
                />

                {/* Subtle inner shadow for depth */}
                <div className="absolute inset-0 rounded-full shadow-[inset_0_-20px_40px_rgba(0,0,0,0.3)]" />
            </div>
        </motion.div>
    )
}

export default HeroPhoto
