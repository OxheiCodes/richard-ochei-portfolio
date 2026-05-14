import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay },
  }),
}

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="about"
      ref={ref}
      className="
        min-h-screen flex flex-col justify-center
        px-6 py-24
        lg:pl-[240px] lg:pr-16
      "
      aria-label="About"
    >
      <div className="flex flex-col lg:flex-row items-center lg:items-start gap-12 lg:gap-16 w-full">

        {/* ── Left: headshot placeholder ── */}
        <motion.div
          variants={fadeUp}
          custom={0}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="w-full max-w-[260px] lg:max-w-[280px] xl:max-w-[320px] flex-shrink-0"
        >
          {/* Outer frame */}
          <div className="relative w-full aspect-[3/4] border border-[#2a2a2a] overflow-hidden group">

            {/* Headshot */}
            <img
              src="/headshot.png"
              alt="Richard Ochei"
              className="absolute inset-0 w-full h-full object-cover object-top"
            />

            {/* Corner accent lines */}
            <span className="absolute top-3 left-3 w-4 h-px bg-[#3a3a3a]" aria-hidden="true" />
            <span className="absolute top-3 left-3 w-px h-4 bg-[#3a3a3a]" aria-hidden="true" />
            <span className="absolute top-3 right-3 w-4 h-px bg-[#3a3a3a]" aria-hidden="true" />
            <span className="absolute top-3 right-3 w-px h-4 bg-[#3a3a3a]" aria-hidden="true" />
            <span className="absolute bottom-3 left-3 w-4 h-px bg-[#3a3a3a]" aria-hidden="true" />
            <span className="absolute bottom-3 left-3 w-px h-4 bg-[#3a3a3a]" aria-hidden="true" />
            <span className="absolute bottom-3 right-3 w-4 h-px bg-[#3a3a3a]" aria-hidden="true" />
            <span className="absolute bottom-3 right-3 w-px h-4 bg-[#3a3a3a]" aria-hidden="true" />
          </div>

          {/* Name tag below image */}
          <div className="mt-4 flex items-center justify-between">
            <span className="text-[9px] tracking-[0.3em] text-[#777] font-light uppercase">Richard Ochei</span>
            <span className="text-[9px] tracking-[0.2em] text-[#444] font-light uppercase">Dev</span>
          </div>
        </motion.div>

        {/* ── Right: text content ── */}
        <div className="flex-1 max-w-lg">
          {/* Section label */}
          <motion.p
            variants={fadeUp}
            custom={0.1}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="text-[10px] tracking-[0.4em] text-[#777] font-light mb-8 uppercase"
          >
            Who I Am
          </motion.p>

          {/* Title */}
          <motion.h2
            variants={fadeUp}
            custom={0.2}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="text-xl tracking-[0.25em] text-[#f5f5f5] font-light uppercase mb-4"
          >
            About Me
          </motion.h2>

          {/* Divider */}
          <motion.div
            variants={fadeUp}
            custom={0.28}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="h-px w-full bg-[#2a2a2a] mb-8"
            aria-hidden="true"
          />

          {/* Body */}
          <motion.p
            variants={fadeUp}
            custom={0.36}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="text-sm leading-[2] text-[#9ca3af] font-light mb-6"
          >
            I am a passionate full-stack developer focused on building modern,
            responsive, and user-friendly web experiences. I enjoy crafting elegant
            interfaces, experimenting with creative ideas, and developing scalable
            applications.
          </motion.p>

          <motion.p
            variants={fadeUp}
            custom={0.44}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="text-sm leading-[2] text-[#9ca3af] font-light"
          >
            Outside of programming, I enjoy design, strategy games, boxing, and
            exploring new technologies.
          </motion.p>

          {/* Skill tags */}
          <motion.div
            variants={fadeUp}
            custom={0.54}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="flex flex-wrap gap-3 mt-10"
            aria-label="Core skills"
          >
            {['React', 'Node.js', 'TypeScript', 'UI/UX', 'Tailwind'].map((skill) => (
              <span
                key={skill}
                className="
                  text-[9px] tracking-[0.25em] uppercase font-light
                  text-[#888] border border-[#2a2a2a]
                  px-3 py-1.5
                  hover:text-[#f5f5f5] hover:border-[#444]
                  transition-colors duration-300
                "
              >
                {skill}
              </span>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  )
}
