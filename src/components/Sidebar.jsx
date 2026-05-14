import { useState } from 'react'
import SocialLinks from './SocialLinks'

const navLinks = [
  { label: 'HOME', href: '#home' },
  { label: 'PROJECTS', href: '#projects' },
]

function NavLink({ label, href, active, onClick }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`
        group relative flex items-center gap-3
        text-xs tracking-[0.25em] font-light
        transition-all duration-300
        ${active ? 'text-[#f5f5f5]' : 'text-[#888] hover:text-[#ccc]'}
      `}
      aria-current={active ? 'page' : undefined}
    >
      <span
        className={`
          block h-px transition-all duration-500 ease-in-out
          ${active ? 'w-8 bg-[#f5f5f5]' : 'w-0 bg-[#555] group-hover:w-5 group-hover:bg-[#888]'}
        `}
        aria-hidden="true"
      />
      {label}
    </a>
  )
}

export default function Sidebar() {
  const [active, setActive] = useState('HOME')
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      {/* ── Desktop sidebar ── */}
      <aside
        className="hidden lg:flex flex-col justify-between fixed left-0 top-0 h-full w-[200px] px-10 py-12 z-40"
        aria-label="Primary navigation"
      >
        {/* Logo / brand mark */}
        <div className="animate-fade-in">
          <span className="text-[10px] tracking-[0.35em] text-[#777] font-light uppercase">
            Portfolio
          </span>
        </div>

        {/* Nav links */}
        <nav className="flex flex-col gap-6" aria-label="Site navigation">
          {navLinks.map((link) => (
            <NavLink
              key={link.label}
              {...link}
              active={active === link.label}
              onClick={(e) => {
                e.preventDefault()
                setActive(link.label)
              }}
            />
          ))}
        </nav>

        {/* Social icons */}
        <div className="animate-fade-in-slow">
          <SocialLinks orientation="vertical" />
        </div>
      </aside>

      {/* ── Mobile top bar ── */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-5 bg-[#050505]/90 backdrop-blur-sm border-b border-[#2a2a2a]/50">
        <span className="text-[10px] tracking-[0.35em] text-[#888] font-light uppercase">
          Portfolio
        </span>

        <button
          onClick={() => setMenuOpen((o) => !o)}
          className="text-[#888] hover:text-[#f5f5f5] transition-colors duration-200 p-1"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span className="flex flex-col gap-[5px]">
            <span
              className={`block h-px w-5 bg-current transition-all duration-300 origin-center ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`}
            />
            <span
              className={`block h-px w-5 bg-current transition-all duration-300 ${menuOpen ? 'opacity-0 scale-x-0' : ''}`}
            />
            <span
              className={`block h-px w-5 bg-current transition-all duration-300 origin-center ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`}
            />
          </span>
        </button>
      </header>

      {/* ── Mobile dropdown menu ── */}
      <div
        className={`
          lg:hidden fixed inset-0 z-40 bg-[#050505]/95 backdrop-blur-md
          flex flex-col items-center justify-center gap-10
          transition-all duration-500 ease-in-out
          ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
        `}
        aria-hidden={!menuOpen}
      >
        <nav className="flex flex-col items-center gap-8" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => {
                setActive(link.label)
                setMenuOpen(false)
              }}
              className={`
                text-sm tracking-[0.3em] font-light transition-colors duration-200
                ${active === link.label ? 'text-[#f5f5f5]' : 'text-[#888] hover:text-[#ccc]'}
              `}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <SocialLinks orientation="horizontal" />
      </div>
    </>
  )
}
