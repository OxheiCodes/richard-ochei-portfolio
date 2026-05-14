const LinkedInIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)

const GitHubIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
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

const EmailIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
)

const links = [
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/richardochei',
    icon: <LinkedInIcon />,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/richardochei',
    icon: <GitHubIcon />,
  },
  {
    label: 'Email',
    href: 'mailto:richardochei@email.com',
    icon: <EmailIcon />,
  },
]

export default function SocialLinks({ orientation = 'vertical' }) {
  const isVertical = orientation === 'vertical'

  return (
    <div
      className={`flex items-center gap-5 ${isVertical ? 'flex-col' : 'flex-row'}`}
      role="list"
      aria-label="Social media links"
    >
      {links.map(({ label, href, icon }) => (
        <a
          key={label}
          href={href}
          target={label !== 'Email' ? '_blank' : undefined}
          rel={label !== 'Email' ? 'noopener noreferrer' : undefined}
          aria-label={label}
          role="listitem"
          className="
            text-[#888] hover:text-[#f5f5f5]
            transition-all duration-300 ease-in-out
            hover:scale-110
            p-1.5
            rounded
            border border-transparent
            hover:border-[#2a2a2a]
          "
        >
          {icon}
        </a>
      ))}
    </div>
  )
}
