import { Link } from 'react-router-dom'
import { Container } from '../components/Container'
import { Button } from '../components/Button'
import { SectionHeading } from '../components/SectionHeading'
import { CheckatradeBanner } from '../components/CheckatradeBanner'
import { CheckatradeBadge } from '../components/CheckatradeBadge'
import { CTASection } from '../components/CTASection'
import { services } from '../data/services'
import { site } from '../data/site'
import {
  ArrowRightIcon,
  CheckIcon,
  ClockIcon,
  MapPinIcon,
  PhoneIcon,
  StarIcon,
  ThumbIcon,
} from '../components/icons'

const heroImage =
  'https://images.unsplash.com/photo-1487252665478-49b61b47f302?auto=format&fit=crop&w=1200&q=70'

const promises = [
  {
    icon: ClockIcon,
    title: 'Punctual & tidy',
    text: 'I turn up when I say I will and leave your home clean.',
  },
  {
    icon: ThumbIcon,
    title: 'Fair, upfront prices',
    text: 'Clear quotes with no surprises and no call-out fees.',
  },
  {
    icon: StarIcon,
    title: 'Checkatrade rated',
    text: 'Reviewed by real local customers you can trust.',
  },
]

export function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink-950">
        <img
          src={heroImage}
          alt="Handyman tools laid out on a workbench"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/80 to-ink-950/40" />
        <Container className="relative py-20 sm:py-28">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-500/15 px-3 py-1 text-sm font-medium text-brand-300 ring-1 ring-brand-500/30">
              <MapPinIcon className="h-4 w-4" />
              Based in {site.area}
            </span>
            <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
              Your reliable{' '}
              <span className="text-brand-400">independent handyman</span> in
              East London
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-200">
              From leaky taps and light electrics to painting, flat-pack, decking
              and locks &mdash; one trusted local tradesman for the whole
              to-do list. No job too small.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={site.phoneHref} variant="primary">
                <PhoneIcon className="h-4 w-4" />
                Call {site.phone}
              </Button>
              <Button to="/contact" variant="white">
                Get a free quote
                <ArrowRightIcon className="h-4 w-4" />
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-200">
              {['Free quotes', 'No call-out fees', 'Same-day replies'].map((t) => (
                <span key={t} className="inline-flex items-center gap-1.5">
                  <CheckIcon className="h-4 w-4 text-brand-400" />
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-8">
              <CheckatradeBadge />
            </div>
          </div>
        </Container>
      </section>

      {/* Promises / why choose */}
      <section className="border-b border-ink-100 bg-ink-50 py-14">
        <Container>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {promises.map((p) => (
              <div key={p.title} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-500/10 text-brand-600">
                  <p.icon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-semibold text-ink-900">{p.title}</h3>
                  <p className="mt-1 text-sm text-ink-700">{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Services preview */}
      <section className="py-20">
        <Container>
          <SectionHeading
            eyebrow="What I do"
            title="A handyman for every job around the home"
            intro="One friendly, skilled pair of hands covering the jobs most people struggle to find someone reliable for."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Link
                key={s.slug}
                to="/services"
                className="group overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={s.image}
                    alt={s.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="flex items-center justify-between font-semibold text-ink-900">
                    {s.title}
                    <ArrowRightIcon className="h-4 w-4 text-brand-500 opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" />
                  </h3>
                  <p className="mt-1 text-sm text-ink-700">{s.short}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button to="/services" variant="secondary">
              See all services
              <ArrowRightIcon className="h-4 w-4" />
            </Button>
          </div>
        </Container>
      </section>

      {/* Testimonial strip */}
      <section className="bg-ink-50 py-16">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <div className="flex justify-center gap-1 text-brand-500">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} className="h-6 w-6" />
              ))}
            </div>
            <blockquote className="mt-6 text-xl font-medium leading-relaxed text-ink-900 sm:text-2xl">
              &ldquo;Tony sorted a list of odd jobs we&rsquo;d been putting off
              for months in a single afternoon. Tidy, friendly and reasonably
              priced &mdash; exactly what you want from a local handyman.&rdquo;
            </blockquote>
            <p className="mt-5 text-sm font-semibold text-ink-700">
              &mdash; A happy customer in East London
            </p>
            <div className="mt-6">
              <a
                href={site.checkatradeReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700"
              >
                Read &amp; leave reviews on Checkatrade
                <ArrowRightIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Container>
      </section>

      <CheckatradeBanner />
      <CTASection />
    </>
  )
}
