export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      className="
        px-6 py-8
        lg:pl-[240px] lg:pr-16
        border-t border-[#2a2a2a]/40
        flex items-center justify-between
      "
      aria-label="Site footer"
    >
      <p className="text-[9px] tracking-[0.3em] text-[#777] font-light uppercase">
        &copy; {year} Richard Ochei. All rights reserved.
      </p>
      <p className="text-[9px] tracking-[0.25em] text-[#666] font-light uppercase hidden sm:block">
        Designed &amp; Built by Richard
      </p>
    </footer>
  )
}
