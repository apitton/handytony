import { Link } from 'react-router-dom'
import { Container } from './Container'
import { Logo } from './Logo'
import { navLinks, site } from '../data/site'
import { services } from '../data/services'
import { MailIcon, MapPinIcon, PhoneIcon, StarIcon } from './icons'

export function Footer() {
  return (
    <footer className="mt-20 bg-ink-950 text-ink-200">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="[&_span]:text-white">
              <Logo light />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-ink-200/80">
              Friendly, reliable handyman services across {site.area}. No job too
              small — one call sorts your to-do list.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Pages</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    to={l.href}
                    className="text-ink-200/80 transition hover:text-brand-400"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Services</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {services.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link
                    to="/services"
                    className="text-ink-200/80 transition hover:text-brand-400"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Get in touch</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={site.phoneHref}
                  className="inline-flex items-center gap-2 text-ink-200/80 transition hover:text-brand-400"
                >
                  <PhoneIcon className="h-4 w-4 text-brand-400" />
                  {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2 text-ink-200/80 transition hover:text-brand-400"
                >
                  <MailIcon className="h-4 w-4 text-brand-400" />
                  {site.email}
                </a>
              </li>
              <li className="inline-flex items-center gap-2 text-ink-200/80">
                <MapPinIcon className="h-4 w-4 text-brand-400" />
                {site.area}
              </li>
              <li>
                <a
                  href={site.checkatradeReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-2 rounded-full bg-brand-500/10 px-3 py-1.5 text-brand-300 ring-1 ring-brand-500/30 transition hover:bg-brand-500/20"
                >
                  <StarIcon className="h-4 w-4" />
                  Review me on Checkatrade
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-ink-200/60 sm:flex-row">
          <p>
            © {2026} {site.name}. All rights reserved.
          </p>
          <p>Independent handyman · {site.area}</p>
        </div>
      </Container>
    </footer>
  )
}
