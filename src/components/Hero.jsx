import { motion } from 'framer-motion'

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.18 },
  },
}

const lineVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

const subtitleVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut', delay: 0.5 },
  },
}

const floatVariants = {
  animate: {
    y: [0, -10, 0],
    transition: { duration: 6, ease: 'easeInOut', repeat: Infinity },
  },
}

export default function Hero() {
  return (
    <section
      id="home"
      className="
        min-h-screen flex flex-col justify-center
        pl-6 pr-6 pt-28
        lg:pl-[240px] lg:pr-16 lg:pt-0
        relative
      "
      aria-label="Hero"
    >
      {/* Subtle background grid lines */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage:
            'linear-gradient(to right, #2a2a2a18 1px, transparent 1px), linear-gradient(to bottom, #2a2a2a18 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      {/* Radial glow behind name */}
      <div
        className="absolute left-1/4 top-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none opacity-[0.04]"
        aria-hidden="true"
        style={{
          background: 'radial-gradient(circle, #ffffff 0%, transparent 70%)',
        }}
      />

      <motion.div
        className="relative z-10 max-w-4xl"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Pre-title label */}
        <motion.p
          variants={subtitleVariants}
          className="text-[10px] tracking-[0.4em] text-[#777] font-light mb-8 uppercase"
        >
          Software Developer
        </motion.p>

        {/* Hero name */}
        <motion.div variants={floatVariants} animate="animate">
          <h1 className="leading-[0.88] mb-6 select-none" aria-label="Richard Ochei">
            <motion.span
              variants={lineVariants}
              className="
                block
                text-[clamp(72px,12vw,160px)]
                font-extralight tracking-tight
                text-[#f5f5f5]
                uppercase
              "
            >
              RICHARD
            </motion.span>
            <motion.span
              variants={lineVariants}
              className="
                block
                text-[clamp(72px,12vw,160px)]
                font-extralight tracking-tight
                text-[#f5f5f5]
                uppercase
              "
            >
              OCHEI
            </motion.span>
          </h1>
        </motion.div>

        {/* Divider line */}
        <motion.div
          variants={subtitleVariants}
          className="h-px w-16 bg-[#2a2a2a] mb-6"
          aria-hidden="true"
        />

        {/* Role subtitle */}
        <motion.p
          variants={subtitleVariants}
          className="text-sm tracking-[0.3em] text-[#9ca3af] font-light uppercase"
        >
          Web Developer / Software Engineer
        </motion.p>

        {/* Download CV button */}
        <motion.div
          variants={subtitleVariants}
          className="mt-10"
        >
          <a
            href="/cv.pdf"
            download="Richard_Ochei_CV.pdf"
            className="
              inline-flex items-center gap-3
              px-7 py-3
              border border-[#3a3a3a] hover:border-[#f5f5f5]/40
              text-[10px] tracking-[0.3em] uppercase font-light
              text-[#9ca3af] hover:text-[#f5f5f5]
              transition-all duration-300
              group
            "
            aria-label="Download CV"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="group-hover:translate-y-0.5 transition-transform duration-300"
              aria-hidden="true"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download CV
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-10 left-6 lg:left-[240px] flex items-center gap-4"
        aria-hidden="true"
      >
        <span className="text-[9px] tracking-[0.35em] text-[#777] uppercase font-light">
          Scroll
        </span>
        <span className="block h-px w-8 bg-[#2a2a2a]" />
      </motion.div>
    </section>
  )
}
