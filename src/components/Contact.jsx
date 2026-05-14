import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import SocialLinks from './SocialLinks'

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay },
  }),
}

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="contact"
      ref={ref}
      className="
        min-h-[60vh] flex flex-col justify-center
        px-6 py-24
        lg:pl-[240px] lg:pr-16
        border-t border-[#2a2a2a]/50
      "
      aria-label="Contact"
    >
      <div className="max-w-lg">
        {/* Section label */}
        <motion.p
          variants={fadeUp}
          custom={0}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-[10px] tracking-[0.4em] text-[#777] font-light mb-8 uppercase"
        >
          Get In Touch
        </motion.p>

        {/* Heading */}
        <motion.h2
          variants={fadeUp}
          custom={0.1}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="
            text-[clamp(32px,6vw,72px)]
            font-extralight leading-[0.95]
            text-[#f5f5f5] uppercase
            tracking-tight mb-8
          "
        >
          Let's Work
          <br />
          Together
        </motion.h2>

        {/* Divider */}
        <motion.div
          variants={fadeUp}
          custom={0.2}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="h-px w-16 bg-[#2a2a2a] mb-8"
          aria-hidden="true"
        />

        {/* Contact text */}
        <motion.p
          variants={fadeUp}
          custom={0.3}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-xs tracking-[0.2em] text-[#888] font-light mb-3 uppercase"
        >
          For all inquiries, email me at
        </motion.p>

        <motion.a
          variants={fadeUp}
          custom={0.4}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          href="mailto:richardochei@email.com"
          className="
            inline-block
            text-sm tracking-[0.15em] text-[#9ca3af] font-light
            border-b border-[#2a2a2a]
            pb-0.5
            hover:text-[#f5f5f5] hover:border-[#f5f5f5]
            transition-all duration-300
          "
          aria-label="Send email to richardochei@email.com"
        >
          richardochei@email.com
        </motion.a>

        {/* Mobile social links (hidden on desktop where sidebar shows them) */}
        <motion.div
          variants={fadeUp}
          custom={0.5}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="mt-12 lg:hidden"
        >
          <SocialLinks orientation="horizontal" />
        </motion.div>
      </div>
    </section>
  )
}
