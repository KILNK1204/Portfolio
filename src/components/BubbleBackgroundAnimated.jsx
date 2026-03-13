import * as React from 'react'
import {
    motion,
    useMotionValue,
    useSpring,
} from 'motion/react'

function BubbleBackground({
    interactive = true,
    transition = { stiffness: 40, damping: 30 },
    colors = {
        first: '16,185,129',    // emerald
        second: '45,212,191',   // teal
        third: '6,182,212',     // cyan
        fourth: '34,197,94',    // green
        fifth: '20,184,166',    // teal variant
        sixth: '52,211,153',    // emerald light
    },
    className,
    children,
    ...props
}) {
    const containerRef = React.useRef(null)

    const mouseX = useMotionValue(0)
    const mouseY = useMotionValue(0)
    const springX = useSpring(mouseX, transition)
    const springY = useSpring(mouseY, transition)

    const rectRef = React.useRef(null)
    const rafIdRef = React.useRef(null)

    React.useLayoutEffect(() => {
        const updateRect = () => {
            if (containerRef.current) {
                rectRef.current = containerRef.current.getBoundingClientRect()
            }
        }

        updateRect()

        const el = containerRef.current
        const ro = new ResizeObserver(updateRect)
        if (el) ro.observe(el)

        window.addEventListener('resize', updateRect)
        window.addEventListener('scroll', updateRect, { passive: true })

        return () => {
            ro.disconnect()
            window.removeEventListener('resize', updateRect)
            window.removeEventListener('scroll', updateRect)
        }
    }, [])

    React.useEffect(() => {
        if (!interactive) return

        const el = containerRef.current
        if (!el) return

        const handleMouseMove = (e) => {
            const rect = rectRef.current
            if (!rect) return
            const centerX = rect.left + rect.width / 2
            const centerY = rect.top + rect.height / 2

            if (rafIdRef.current != null) cancelAnimationFrame(rafIdRef.current)
            rafIdRef.current = requestAnimationFrame(() => {
                mouseX.set(e.clientX - centerX)
                mouseY.set(e.clientY - centerY)
            })
        }

        el.addEventListener('mousemove', handleMouseMove, { passive: true })
        return () => {
            el.removeEventListener('mousemove', handleMouseMove)
            if (rafIdRef.current != null) cancelAnimationFrame(rafIdRef.current)
        }
    }, [interactive, mouseX, mouseY])

    return (
        <div
            ref={containerRef}
            className={`relative size-full overflow-hidden bg-gradient-to-br from-primary to-midnight ${className || ''}`}
            {...props}
        >
            <style>
                {`
                    :root {
                        --first-color: ${colors.first};
                        --second-color: ${colors.second};
                        --third-color: ${colors.third};
                        --fourth-color: ${colors.fourth};
                        --fifth-color: ${colors.fifth};
                        --sixth-color: ${colors.sixth};
                    }
                `}
            </style>

            <svg
                xmlns="http://www.w3.org/2000/svg"
                className="absolute top-0 left-0 w-0 h-0"
            >
                <defs>
                    <filter id="goo">
                        <feGaussianBlur
                            in="SourceGraphic"
                            stdDeviation="16"
                            result="blur"
                        />
                        <feColorMatrix
                            in="blur"
                            mode="matrix"
                            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8"
                            result="goo"
                        />
                        <feBlend in="SourceGraphic" in2="goo" />
                    </filter>
                </defs>
            </svg>

            <div
                className="absolute inset-0"
                style={{ filter: 'url(#goo) blur(40px)' }}
            >
                <motion.div
                    className="absolute rounded-full size-[70%] -top-[10%] -right-[10%] mix-blend-hard-light bg-[radial-gradient(circle_at_center,rgba(var(--first-color),0.5)_0%,rgba(var(--first-color),0)_50%)]"
                    animate={{ y: [-50, 50, -50] }}
                    transition={{ duration: 30, ease: 'easeInOut', repeat: Infinity }}
                    style={{ transform: 'translateZ(0)', willChange: 'transform' }}
                />

                <motion.div
                    className="absolute inset-0 flex justify-center items-center origin-[calc(50%-400px)]"
                    animate={{ rotate: 360 }}
                    transition={{
                        duration: 20,
                        ease: 'linear',
                        repeat: Infinity,
                        repeatType: 'loop',
                    }}
                    style={{ transform: 'translateZ(0)', willChange: 'transform' }}
                >
                    <div className="rounded-full size-[70%] mix-blend-hard-light bg-[radial-gradient(circle_at_center,rgba(var(--second-color),0.5)_0%,rgba(var(--second-color),0)_50%)]" />
                </motion.div>

                <motion.div
                    className="absolute inset-0 flex justify-center items-center origin-[calc(50%+400px)]"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 40, ease: 'linear', repeat: Infinity }}
                    style={{ transform: 'translateZ(0)', willChange: 'transform' }}
                >
                    <div className="absolute rounded-full size-[70%] bg-[radial-gradient(circle_at_center,rgba(var(--third-color),0.5)_0%,rgba(var(--third-color),0)_50%)] mix-blend-hard-light top-[calc(50%+200px)] left-[calc(50%-500px)]" />
                </motion.div>

                <motion.div
                    className="absolute rounded-full size-[70%] -bottom-[10%] -left-[10%] mix-blend-hard-light bg-[radial-gradient(circle_at_center,rgba(var(--fourth-color),0.5)_0%,rgba(var(--fourth-color),0)_50%)] opacity-50"
                    animate={{ x: [-50, 50, -50] }}
                    transition={{ duration: 40, ease: 'easeInOut', repeat: Infinity }}
                    style={{ transform: 'translateZ(0)', willChange: 'transform' }}
                />

                <motion.div
                    className="absolute inset-0 flex justify-center items-center origin-[calc(50%_-_800px)_calc(50%_+_200px)]"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, ease: 'linear', repeat: Infinity }}
                    style={{ transform: 'translateZ(0)', willChange: 'transform' }}
                >
                    <div className="absolute rounded-full size-[120%] mix-blend-hard-light bg-[radial-gradient(circle_at_center,rgba(var(--fifth-color),0.4)_0%,rgba(var(--fifth-color),0)_50%)] top-[calc(50%-60%)] left-[calc(50%-60%)]" />
                </motion.div>

                {interactive && (
                    <motion.div
                        className="absolute rounded-full size-full mix-blend-hard-light bg-[radial-gradient(circle_at_center,rgba(var(--sixth-color),0.4)_0%,rgba(var(--sixth-color),0)_50%)] opacity-50"
                        style={{
                            x: springX,
                            y: springY,
                            transform: 'translateZ(0)',
                            willChange: 'transform',
                        }}
                    />
                )}
            </div>

            {children}
        </div>
    )
}

export default BubbleBackground
