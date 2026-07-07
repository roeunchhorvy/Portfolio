import { useEffect, useRef, useState } from 'react'

/* ============================================================================
 *  EDIT ME — All of your personal details live in this one config object.
 *  Replace the placeholder values below with your real info and you're done.
 * ========================================================================== */
const CONFIG = {
  name: 'Chhorvy',
  fullName: 'Chhorvy [Your Last Name]',
  tagline: 'Web Developer | GKS Scholar in South Korea',
  email: 'youremail@example.com',
  github: 'https://github.com/your-username',
  linkedin: 'https://linkedin.com/in/your-username',

  about: [
    `Hi! I'm Chhorvy, an aspiring web developer currently studying in South Korea
     as a recipient of the Global Korea Scholarship (GKS) — a competitive,
     fully-funded scholarship awarded by the Korean government to outstanding
     international students.`,
    `Being selected for the GKS reflects both my academic excellence and my drive
     to grow in an international environment. Living and studying abroad has
     sharpened my adaptability, cross-cultural communication, and hunger to keep
     learning.`,
    `I'm passionate about building clean, responsive, user-focused web experiences.
     I love turning ideas into polished interfaces with modern tools like React
     and Tailwind CSS, and I'm always exploring the next thing to build.`,
  ],

  skills: [
    'HTML',
    'CSS',
    'JavaScript',
    'React',
    'Tailwind',
    'Git',
    'Node.js',
  ],

  projects: [
    {
      title: 'Project One',
      description:
        'A short description of what this project does, the problem it solves, and your role in building it. Replace with your real project.',
      tech: ['React', 'Tailwind', 'Vite'],
      demo: 'https://example.com',
      repo: 'https://github.com/your-username/project-one',
    },
    {
      title: 'Project Two',
      description:
        'Describe a second project here — highlight an interesting feature, an API you integrated, or a challenge you overcame.',
      tech: ['JavaScript', 'Node.js', 'CSS'],
      demo: 'https://example.com',
      repo: 'https://github.com/your-username/project-two',
    },
    {
      title: 'Project Three',
      description:
        'A third project showcase. Mention the tech stack and what you learned. Add a screenshot to replace the placeholder above.',
      tech: ['React', 'HTML', 'Git'],
      demo: 'https://example.com',
      repo: 'https://github.com/your-username/project-three',
    },
  ],
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

/* ---------------------------------------------------------------------------
 *  Inline SVG icons (no external icon library needed)
 * ------------------------------------------------------------------------- */
function GitHubIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.2.8-.5v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17 4.6 18 4.9 18 4.9c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.6.8.5 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.7 18.3.5 12 .5Z" />
    </svg>
  )
}

function LinkedInIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 19H5v-9h3v9ZM6.5 8.7a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6ZM19 19h-3v-4.7c0-1.1 0-2.6-1.6-2.6s-1.8 1.2-1.8 2.5V19h-3v-9h2.9v1.2h.1a3.2 3.2 0 0 1 2.9-1.6c3.1 0 3.7 2 3.7 4.7V19Z" />
    </svg>
  )
}

function MailIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 6L2 7" />
    </svg>
  )
}

function ExternalIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
  )
}

/* ---------------------------------------------------------------------------
 *  Reveal — fades/slides children in when they scroll into view.
 *  Respects prefers-reduced-motion (shows instantly, no animation).
 * ------------------------------------------------------------------------- */
function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setShown(true)
      return
    }
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.15 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        shown ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  )
}

/* ---------------------------------------------------------------------------
 *  useActiveSection — scroll-spy: returns the id of the section in view.
 * ------------------------------------------------------------------------- */
function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5, 1] },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [ids])

  return active
}

/* ---------------------------------------------------------------------------
 *  Navbar (fixed) with scroll-spy active link
 * ------------------------------------------------------------------------- */
function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(NAV_LINKS.map((l) => l.href.slice(1)))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-slate-950/80 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#home" className="text-lg font-bold tracking-tight text-white">
          {CONFIG.name}
          <span className="text-brand-500">.</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.href.slice(1)
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative text-sm font-medium transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:rounded-full after:bg-brand-500 after:transition-all ${
                    isActive
                      ? 'text-white after:w-full'
                      : 'text-slate-300 hover:text-white after:w-0 hover:after:w-full'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-md p-2 text-slate-300 hover:bg-white/10 hover:text-white md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <ul className="space-y-1 border-t border-white/10 bg-slate-950/95 px-6 py-4 md:hidden">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.href.slice(1)
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`block rounded-md px-3 py-2 text-base font-medium hover:bg-white/10 hover:text-white ${
                    isActive ? 'bg-brand-500/10 text-white' : 'text-slate-300'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>
      )}
    </header>
  )
}

/* ---------------------------------------------------------------------------
 *  Section heading helper
 * ------------------------------------------------------------------------- */
function SectionHeading({ eyebrow, title }) {
  return (
    <div className="mb-12 text-center">
      <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-brand-400">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold text-white sm:text-4xl">{title}</h2>
      <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-brand-500 to-brand-400" />
    </div>
  )
}

/* ---------------------------------------------------------------------------
 *  Hero
 * ------------------------------------------------------------------------- */
function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950" />
      <div className="absolute -top-24 -right-24 -z-10 h-96 w-96 rounded-full bg-brand-600/30 blur-3xl animate-float" />
      <div className="absolute -bottom-24 -left-24 -z-10 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />

      <div className="mx-auto max-w-6xl px-6 py-32">
        <div className="max-w-3xl animate-fade-up">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-500/40 bg-brand-500/10 px-4 py-1.5 text-sm font-medium text-brand-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            GKS Scholar · Studying in South Korea 🇰🇷
          </span>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl">
            Hi, I'm <span className="bg-gradient-to-r from-brand-400 to-indigo-300 bg-clip-text text-transparent">{CONFIG.name}</span>
          </h1>

          <p className="mt-4 text-xl font-medium text-slate-300 sm:text-2xl">
            {CONFIG.tagline}
          </p>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400">
            Aspiring web developer passionate about crafting clean, responsive,
            and modern web experiences — building my future one line of code at a time.
          </p>

          {/* CTA buttons */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={CONFIG.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl"
            >
              <GitHubIcon className="h-5 w-5" /> GitHub
            </a>
            <a
              href={CONFIG.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-xl"
            >
              <LinkedInIcon className="h-5 w-5" /> LinkedIn
            </a>
            <a
              href={`mailto:${CONFIG.email}`}
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-white/10"
            >
              <MailIcon className="h-5 w-5" /> Email
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------------------
 *  About
 * ------------------------------------------------------------------------- */
function About() {
  return (
    <section id="about" className="border-t border-white/5 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading eyebrow="Get to know me" title="About Me" />
        </Reveal>

        <div className="grid items-start gap-12 md:grid-cols-5">
          {/* Highlight card */}
          <Reveal className="md:col-span-2">
            <div className="rounded-2xl border border-brand-500/30 bg-gradient-to-br from-brand-600/20 to-indigo-500/5 p-8">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500/20 text-2xl">
                🎓
              </div>
              <h3 className="text-xl font-bold text-white">
                Global Korea Scholarship
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                A prestigious, fully-funded scholarship from the Korean
                government awarded to top international students — a milestone
                that reflects academic excellence and global ambition.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-slate-300">
                <li className="flex items-center gap-2">
                  <span className="text-brand-400">✓</span> Government-funded &amp; highly competitive
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-brand-400">✓</span> Studying full-time in South Korea
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-brand-400">✓</span> International, cross-cultural experience
                </li>
              </ul>
            </div>
          </Reveal>

          {/* Bio */}
          <Reveal delay={120} className="space-y-5 md:col-span-3">
            {CONFIG.about.map((para, i) => (
              <p key={i} className="text-base leading-relaxed text-slate-300">
                {para}
              </p>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------------------
 *  Skills — real inline brand SVG logos (no icon library)
 * ------------------------------------------------------------------------- */
const SKILL_ICONS = {
  HTML: (
    <svg viewBox="0 0 128 128" className="h-full w-full">
      <path fill="#E44D26" d="M19.4 118.1L8.9 0h110.2l-10.5 118.1L63.9 128z" />
      <path fill="#F16529" d="M64 118.3l36.1-10 9-100.7H64z" />
      <path fill="#EBEBEB" d="M64 52.2H45.9l-1.2-14H64V24.5H29.5l3.7 41.5H64zm0 35.5l-15.2-4.1-1-10.9H34l1.9 21.5L64 101.9z" />
      <path fill="#fff" d="M63.9 52.2v13.8h16.8l-1.6 17.7-15.2 4.1v14.3l28-7.7 2.9-32.2zm0-27.7v13.7h33.2l1.1-13.7z" />
    </svg>
  ),
  CSS: (
    <svg viewBox="0 0 128 128" className="h-full w-full">
      <path fill="#1572B6" d="M18.8 118L8.3 0h111.4l-10.5 117.9-45.3 12.6z" />
      <path fill="#33A9DC" d="M64 120.8l36.6-10.1 9-100.7H64z" />
      <path fill="#fff" d="M64 52.9H82.3l1.3-14.1H64V25h35l-.3 3.8-3.4 38.4H64z" />
      <path fill="#EBEBEB" d="M64 89.9v14.3l-30.9-8.6-2-23.6h14.2l1 11.4 17.7 4.8z" />
      <path fill="#fff" d="M81.1 67l-1.9 21.1L64 92.4v14.3l28.1-7.8 4.3-48H64v14.1z" />
      <path fill="#EBEBEB" d="M64 38.8v14.1H30.3l-.3-3.1-.6-7.2-.4-3.8zm0 28.1v14.1H48.7l-.3-3.1-.6-7.2-.4-3.8z" />
    </svg>
  ),
  JavaScript: (
    <svg viewBox="0 0 128 128" className="h-full w-full">
      <path fill="#F0DB4F" d="M2 2h124v124H2z" />
      <path fill="#323330" d="M116.5 96.3c-.9-5.7-4.6-10.4-15.4-14.8-3.8-1.7-8-3-9.3-5.9-.4-1.7-.5-2.7-.2-3.7.7-3 4.3-3.9 7.1-3.1 1.8.6 3.6 2 4.6 4.2 5-3.2 5-3.2 8.4-5.4-1.3-2-2-2.9-2.8-3.8-3-3.3-6.9-5-13.3-4.9l-3.3.4c-3.2.8-6.2 2.5-8 4.7-5.3 6-3.8 16.5 2.6 20.8 6.3 4.8 15.6 5.8 16.8 10.3 1.1 5.5-4.1 7.2-9.3 6.6-3.8-.8-5.9-2.7-8.2-6.2l-8.6 5c1 2.2 2.1 3.2 3.8 5.2 8.2 8.3 28.7 7.9 32.4-4.8.1-.4 1-3 .3-7zM70.9 65.2h-10.5l-.1 27.2c0 5.8.3 11.1-.6 12.7-1.5 3.1-5.4 2.7-7.2 2.1-1.8-.9-2.7-2.2-3.8-4-.3-.5-.5-.9-.6-.9l-8.5 5.2c1.4 2.9 3.5 5.4 6.2 7 4 2.4 9.4 3.1 15 1.8 3.7-1.1 6.9-3.3 8.5-6.7 2.4-4.3 1.9-9.6 1.9-15.4.1-9.4 0-18.8 0-28.3z" />
    </svg>
  ),
  React: (
    <svg viewBox="-11.5 -10.23 23 20.46" className="h-full w-full">
      <circle r="2.05" fill="#61DAFB" />
      <g stroke="#61DAFB" strokeWidth="1" fill="none">
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
    </svg>
  ),
  Tailwind: (
    <svg viewBox="0 0 128 128" className="h-full w-full">
      <path fill="#38bdf8" d="M64 26.9c-17.1 0-27.8 8.5-32 25.6 6.4-8.5 13.9-11.7 22.4-9.6 4.9 1.2 8.4 4.7 12.2 8.6 6.3 6.4 13.7 13.8 29.8 13.8 17.1 0 27.8-8.5 32-25.6-6.4 8.5-13.9 11.7-22.4 9.6-4.9-1.2-8.3-4.7-12.2-8.6-6.3-6.3-13.6-13.8-29.8-13.8zM32 64c-17.1 0-27.8 8.5-32 25.6 6.4-8.5 13.9-11.7 22.4-9.6 4.9 1.2 8.3 4.7 12.2 8.6 6.3 6.4 13.7 13.8 29.8 13.8 17.1 0 27.8-8.5 32-25.6-6.4 8.5-13.9 11.7-22.4 9.6-4.9-1.2-8.3-4.7-12.2-8.6C55.5 71.5 48.1 64 32 64z" />
    </svg>
  ),
  Git: (
    <svg viewBox="0 0 128 128" className="h-full w-full">
      <path fill="#F34F29" d="M124.7 58.4L69.6 3.3c-3.2-3.2-8.3-3.2-11.5 0L46.7 14.7l14.5 14.5c3.4-1.1 7.3-.4 10 2.3 2.7 2.7 3.4 6.7 2.2 10.1L87.4 55.6c3.4-1.2 7.4-.4 10.1 2.3 3.8 3.8 3.8 9.9 0 13.7-3.8 3.8-9.9 3.8-13.7 0-2.8-2.8-3.5-7.1-2.1-10.6L69.7 48.9v34.3c.9.5 1.8 1.1 2.6 1.9 3.8 3.8 3.8 9.9 0 13.7-3.8 3.8-9.9 3.8-13.7 0-3.8-3.8-3.8-9.9 0-13.7 1-1 2.1-1.7 3.3-2.2V48.3c-1.2-.5-2.3-1.2-3.3-2.2-2.8-2.8-3.5-7.1-2-10.7L45.6 21.3 3.3 63.5c-3.2 3.2-3.2 8.3 0 11.5l55.1 55.1c3.2 3.2 8.3 3.2 11.5 0l54.8-54.8c3.2-3.1 3.2-8.3 0-11.4z" />
    </svg>
  ),
  'Node.js': (
    <svg viewBox="0 0 128 128" className="h-full w-full">
      <path fill="#83CD29" d="M64 128a11.4 11.4 0 0 1-5.7-1.5l-18.1-10.7c-2.7-1.5-1.4-2-.5-2.3 3.6-1.3 4.3-1.5 8.2-3.7.4-.2.9-.1 1.3.1l13.9 8.3c.5.3 1.2.3 1.7 0l54.3-31.4c.5-.3.8-.9.8-1.5V21.5c0-.6-.3-1.2-.9-1.5L64.9 88.6c-.5.3-1.2.3-1.7 0L8.9 20c-.5-.3-.9-.9-.9-1.5v-.1c0-.6.4-1.2.9-1.5L63.1.9c.5-.3 1.2-.3 1.8 0l54.2 31.4c.5.3.9.9.9 1.5v62.8c0 .6-.3 1.2-.9 1.5l-54.2 31.4A11.4 11.4 0 0 1 64 128z" />
      <path fill="#404137" d="M81 87.9c-17.8 0-21.5-8.2-21.5-15 0-.7.5-1.2 1.2-1.2h5.3c.6 0 1.1.4 1.2 1 .8 5.4 3.2 8.1 13.8 8.1 8.4 0 12-1.9 12-6.4 0-2.6-1-4.5-14.1-5.8-10.9-1.1-17.7-3.5-17.7-12.2 0-8.1 6.8-12.9 18.2-12.9 12.8 0 19.2 4.4 20 14 0 .3-.1.6-.3.9-.2.2-.5.4-.8.4h-5.4c-.5 0-1-.4-1.1-.9-1.3-5.7-4.4-7.5-12.4-7.5-9 0-10 3.1-10 5.5 0 2.9 1.3 3.7 13.7 5.4 12.3 1.6 18.1 3.9 18.1 12.5 0 8.8-7.3 13.8-20 13.8z" />
    </svg>
  ),
}

function Skills() {
  return (
    <section id="skills" className="border-t border-white/5 bg-slate-900/30 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading eyebrow="What I work with" title="Skills & Tools" />
        </Reveal>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
          {CONFIG.skills.map((skill, i) => (
            <Reveal key={skill} delay={i * 60}>
              <div className="group flex flex-col items-center gap-3 rounded-xl border border-white/10 bg-slate-800/40 p-6 transition-all hover:-translate-y-1 hover:border-brand-500/50 hover:bg-slate-800/80">
                <span className="h-10 w-10 transition-transform group-hover:scale-110">
                  {SKILL_ICONS[skill] ?? <span className="text-3xl">💻</span>}
                </span>
                <span className="text-sm font-semibold text-slate-200">{skill}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------------------
 *  Projects
 * ------------------------------------------------------------------------- */
function ProjectCard({ project }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-800/40 transition-all hover:-translate-y-1.5 hover:border-brand-500/50 hover:shadow-xl hover:shadow-brand-900/30">
      {/* Screenshot placeholder — replace the div with an <img src="..." /> */}
      <div className="relative flex aspect-video items-center justify-center overflow-hidden bg-gradient-to-br from-brand-600/30 to-indigo-500/10">
        <span className="text-sm font-medium text-slate-300/70">
          🖼️ Screenshot Placeholder
        </span>
        {/* Example replacement:
            <img src="/screenshots/project-one.png" alt={project.title}
                 className="h-full w-full object-cover" /> */}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold text-white">{project.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-full border border-brand-500/30 bg-brand-500/10 px-3 py-1 text-xs font-medium text-brand-200"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="mt-6 flex gap-3">
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
          >
            <ExternalIcon className="h-4 w-4" /> Live Demo
          </a>
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/20 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            <GitHubIcon className="h-4 w-4" /> GitHub
          </a>
        </div>
      </div>
    </article>
  )
}

function Projects() {
  return (
    <section id="projects" className="border-t border-white/5 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading eyebrow="Things I've built" title="Projects" />
        </Reveal>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {CONFIG.projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 100} className="h-full">
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------------------
 *  Contact
 * ------------------------------------------------------------------------- */
function Contact() {
  const [status, setStatus] = useState('idle') // idle | sent

  const handleSubmit = (e) => {
    e.preventDefault()
    // No backend wired up. Options to make this live:
    //  1. Point the form at Formspree/Getform (set action + method="POST").
    //  2. Use a mailto fallback (below) or your own API route.
    const data = new FormData(e.currentTarget)
    const subject = encodeURIComponent(`Portfolio message from ${data.get('name')}`)
    const body = encodeURIComponent(`${data.get('message')}\n\nReply to: ${data.get('email')}`)
    window.location.href = `mailto:${CONFIG.email}?subject=${subject}&body=${body}`
    setStatus('sent')
  }

  return (
    <section id="contact" className="border-t border-white/5 bg-slate-900/30 py-24">
      <div className="mx-auto max-w-3xl px-6">
        <Reveal>
          <SectionHeading eyebrow="Let's connect" title="Get In Touch" />
        </Reveal>

        <p className="mx-auto mb-10 max-w-xl text-center text-slate-400">
          Have an opportunity, a question, or just want to say hi? Send me a
          message and I'll get back to you as soon as I can.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-300">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Your name"
                className="w-full rounded-lg border border-white/10 bg-slate-800/60 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-300">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                className="w-full rounded-lg border border-white/10 bg-slate-800/60 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30"
              />
            </div>
          </div>
          <div>
            <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-slate-300">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              placeholder="Write your message..."
              className="w-full resize-none rounded-lg border border-white/10 bg-slate-800/60 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-xl"
          >
            Send Message
          </button>

          {status === 'sent' && (
            <p className="text-center text-sm text-emerald-400">
              Thanks! Your email app should have opened — if not, reach me at {CONFIG.email}.
            </p>
          )}
        </form>

        {/* Social links */}
        <div className="mt-10 flex items-center justify-center gap-4">
          <a href={CONFIG.github} target="_blank" rel="noreferrer" aria-label="GitHub"
             className="rounded-full border border-white/10 p-3 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-brand-500/50 hover:text-white">
            <GitHubIcon className="h-5 w-5" />
          </a>
          <a href={CONFIG.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"
             className="rounded-full border border-white/10 p-3 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-brand-500/50 hover:text-white">
            <LinkedInIcon className="h-5 w-5" />
          </a>
          <a href={`mailto:${CONFIG.email}`} aria-label="Email"
             className="rounded-full border border-white/10 p-3 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-brand-500/50 hover:text-white">
            <MailIcon className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------------------
 *  Footer
 * ------------------------------------------------------------------------- */
function Footer() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <p className="text-sm text-slate-400">
          © {new Date().getFullYear()} {CONFIG.fullName}. All rights reserved.
        </p>
        <p className="text-sm text-slate-500">
          Built with React &amp; Tailwind CSS
        </p>
      </div>
    </footer>
  )
}

/* ---------------------------------------------------------------------------
 *  Back-to-top button (appears after scrolling down)
 * ------------------------------------------------------------------------- */
function BackToTop() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className={`fixed bottom-6 right-6 z-50 inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-600 text-white shadow-lg shadow-black/30 transition-all hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  )
}

/* ---------------------------------------------------------------------------
 *  App
 * ------------------------------------------------------------------------- */
export default function App() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}
