import { motion, useScroll, useTransform } from 'motion/react'

/* Fixed cinematic backdrop: animated burgundy gradient blobs, hairline grid, grain, vignette */
export default function Background() {
  const { scrollYProgress } = useScroll()
  const y1 = useTransform(scrollYProgress, [0, 1], ['0vh', '-40vh'])
  const y2 = useTransform(scrollYProgress, [0, 1], ['0vh', '30vh'])
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-smoky" aria-hidden>
      <motion.div style={{ y: y1 }} className="absolute -left-[10vw] top-[-8vh] h-[75vh] w-[65vw] will-change-transform">
        <div className="anim-drift-a h-full w-full rounded-full opacity-90 blur-[70px]" style={{ background: 'radial-gradient(closest-side, #6D001A 0%, rgba(109,0,26,.55) 45%, transparent 100%)' }} />
      </motion.div>
      <motion.div style={{ y: y2 }} className="absolute -right-[12vw] top-[34vh] h-[80vh] w-[60vw] will-change-transform">
        <div className="anim-drift-b h-full w-full rounded-full opacity-75 blur-[80px]" style={{ background: 'radial-gradient(closest-side, #8E1330 0%, rgba(109,0,26,.45) 45%, transparent 100%)' }} />
      </motion.div>
      <div className="absolute bottom-[-20vh] left-[10vw] h-[60vh] w-[55vw]">
        <div className="anim-drift-c h-full w-full rounded-full opacity-50 blur-[80px]" style={{ background: 'radial-gradient(closest-side, rgba(86,84,73,.9) 0%, rgba(86,84,73,.3) 50%, transparent 100%)' }} />
      </div>
      <div className="hairline-grid absolute inset-0 mx-auto max-w-[1400px]" />
      <div className="grain absolute inset-0" />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(120% 90% at 50% 40%, transparent 60%, rgba(17,18,13,.6) 100%)' }} />
    </div>
  )
}
