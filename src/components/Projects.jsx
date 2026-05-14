import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const ExternalLinkIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
)

const GitHubIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
)

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description:
      'A full-stack online store with product management, cart, and secure Stripe payment integration.',
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 2,
    title: 'Task Management App',
    description:
      'A real-time collaborative board with drag-and-drop tasks, teams, and deadline tracking.',
    tags: ['Next.js', 'TypeScript', 'Prisma', 'Socket.io'],
    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&q=80',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 3,
    title: 'Portfolio CMS',
    description:
      'A headless CMS-powered portfolio with dynamic content, dark theme, and blazing fast performance.',
    tags: ['React', 'Tailwind', 'Sanity.io', 'Vercel'],
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 4,
    title: 'Weather Dashboard',
    description:
      'A clean weather app with geolocation, 7-day forecasts, and animated weather condition visuals.',
    tags: ['React', 'OpenWeather API', 'Chart.js'],
    image: 'https://images.unsplash.com/photo-1504608524841-42584120d285?w=800&q=80',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 5,
    title: 'Social Media Analytics',
    description:
      'A data-driven dashboard that aggregates and visualises engagement metrics across platforms.',
    tags: ['Vue.js', 'D3.js', 'Python', 'FastAPI'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 6,
    title: 'AI Chat Assistant',
    description:
      'A conversational AI app powered by LLMs with streaming responses, chat history, and custom system prompts.',
    tags: ['React', 'OpenAI API', 'Node.js', 'Tailwind'],
    image: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80',
    liveUrl: '#',
    githubUrl: '#',
  },
]

function ProjectCard({ project, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94], delay: index * 0.1 }}
      className="group relative overflow-hidden cursor-pointer"
    >
      {/* Image — fills the entire card */}
      <div className="relative h-64 sm:h-72 xl:h-80 bg-[#0d0d0d] overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover opacity-70 scale-100 group-hover:scale-105 group-hover:opacity-40 transition-all duration-700 ease-in-out"
          loading="lazy"
        />

        {/* Always-visible bottom gradient for title legibility */}
        <div
          className="absolute inset-0 transition-opacity duration-500 group-hover:opacity-0"
          style={{ background: 'linear-gradient(to top, rgba(5,5,5,0.85) 0%, transparent 55%)' }}
          aria-hidden="true"
        />

        {/* Full dark overlay revealed on hover */}
        <div
          className="absolute inset-0 bg-[#050505]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          aria-hidden="true"
        />

        {/* Index badge */}
        <span className="absolute top-4 right-4 text-[10px] tracking-[0.3em] text-[#777] font-light group-hover:opacity-0 transition-opacity duration-300">
          {String(project.id).padStart(2, '0')}
        </span>

        {/* Default state — title at bottom */}
        <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-0 group-hover:translate-y-2 group-hover:opacity-0 transition-all duration-400">
          <h3 className="text-sm tracking-[0.18em] text-[#f5f5f5] font-light uppercase">
            {project.title}
          </h3>
        </div>

        {/* Hover state — description + buttons centred over image */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-6 opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-500 ease-out">
          {/* Title */}
          <h3 className="text-sm tracking-[0.18em] text-[#f5f5f5] font-light uppercase text-center">
            {project.title}
          </h3>

          {/* Thin divider */}
          <div className="h-px w-8 bg-[#3a3a3a]" aria-hidden="true" />

          {/* Description */}
          <p className="text-xs leading-[1.9] text-[#9ca3af] font-light text-center max-w-[260px]">
            {project.description}
          </p>

          {/* Action buttons */}
          <div className="flex items-center gap-3 mt-1">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="
                flex items-center gap-2
                px-4 py-2
                border border-[#f5f5f5]/20 hover:border-[#f5f5f5]/60
                text-[9px] tracking-[0.2em] uppercase font-light
                text-[#f5f5f5]/70 hover:text-[#f5f5f5]
                transition-all duration-300
              "
              aria-label={`View live demo of ${project.title}`}
            >
              <ExternalLinkIcon />
              Live Project
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="
                flex items-center gap-2
                px-4 py-2
                border border-[#f5f5f5]/20 hover:border-[#f5f5f5]/60
                text-[9px] tracking-[0.2em] uppercase font-light
                text-[#f5f5f5]/70 hover:text-[#f5f5f5]
                transition-all duration-300
              "
              aria-label={`View source code of ${project.title} on GitHub`}
            >
              <GitHubIcon />
              GitHub Code
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const headerRef = useRef(null)
  const headerInView = useInView(headerRef, { once: true, margin: '-80px' })

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 32 },
    animate: headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 },
    transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay },
  })

  return (
    <section
      id="projects"
      className="py-24 px-6 lg:pl-[240px] lg:pr-16 border-t border-[#2a2a2a]/50"
      aria-label="Projects"
    >
      {/* Header */}
      <div ref={headerRef} className="mb-16">
        <motion.p
          {...fadeUp(0)}
          className="text-[10px] tracking-[0.4em] text-[#777] font-light mb-8 uppercase"
        >
          Selected Work
        </motion.p>

        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div className="w-full sm:w-auto">
            <motion.h2
              {...fadeUp(0.1)}
              className="text-xl tracking-[0.25em] text-[#f5f5f5] font-light uppercase mb-4"
            >
              Projects
            </motion.h2>
            <motion.div
              {...fadeUp(0.2)}
              className="h-px w-full bg-[#2a2a2a]"
              aria-hidden="true"
            />
          </div>

          <motion.p
            {...fadeUp(0.2)}
            className="text-[10px] tracking-[0.2em] text-[#777] font-light uppercase hidden sm:block"
          >
            {projects.length} projects
          </motion.p>
        </div>
      </div>

      {/* Grid — 1px gaps act as borders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-px bg-[#2a2a2a]">
        {projects.map((project, i) => (
          <div key={project.id} className="bg-[#050505]">
            <ProjectCard project={project} index={i} />
          </div>
        ))}
      </div>
    </section>
  )
}
