import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Logo } from './Logo'
import { Container } from './Container'
import { navLinks, site } from '../data/site'
import { PhoneIcon } from './icons'

export function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  // close the mobile menu whenever the route changes
  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  return (
    <header className="sticky top-0 z-40 border-b border-ink-100 bg-white/90 backdrop-blur">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Logo />

          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'text-brand-600'
                      : 'text-ink-700 hover:text-brand-600'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:block">
            <a
              href={site.phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-600"
            >
              <PhoneIcon className="h-4 w-4" />
              {site.phone}
            </a>
          </div>

          {/* mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-ink-800 hover:bg-ink-100 md:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
              {open ? (
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </Container>

      {/* mobile menu */}
      {open && (
        <div className="border-t border-ink-100 bg-white md:hidden">
          <Container className="py-3">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.href}
                  to={link.href}
                  className={({ isActive }) =>
                    `rounded-md px-3 py-2.5 text-base font-medium ${
                      isActive
                        ? 'bg-brand-50 text-brand-600'
                        : 'text-ink-700 hover:bg-ink-100'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
            <div className="mt-3 flex flex-col gap-2">
              <a
                href={site.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white"
              >
                <PhoneIcon className="h-4 w-4" />
                Call {site.phone}
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-full border border-ink-200 px-4 py-2.5 text-sm font-semibold text-ink-800"
              >
                Get a free quote
              </Link>
            </div>
          </Container>
        </div>
      )}
    </header>
  )
}
