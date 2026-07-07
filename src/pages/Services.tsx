import { Container } from '../components/Container'
import { PageHeader } from '../components/PageHeader'
import { CTASection } from '../components/CTASection'
import { CheckatradeBanner } from '../components/CheckatradeBanner'
import { services } from '../data/services'
import { CheckIcon } from '../components/icons'

export function Services() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Everything on your to-do list, sorted"
        intro="Whatever needs doing around your home or rental, there's a good chance I can help. Here's the range of work I take on across East London."
      />

      <section className="py-16 sm:py-20">
        <Container>
          <div className="space-y-16 sm:space-y-24">
            {services.map((s, i) => (
              <div
                key={s.slug}
                id={s.slug}
                className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14"
              >
                <div
                  className={`overflow-hidden rounded-3xl shadow-sm ${
                    i % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <img
                    src={s.image}
                    alt={s.title}
                    loading="lazy"
                    className="aspect-[4/3] h-full w-full object-cover"
                  />
                </div>
                <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                  <h2 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">
                    {s.title}
                  </h2>
                  <p className="mt-4 text-lg leading-relaxed text-ink-700">
                    {s.description}
                  </p>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" />
                        <span className="text-ink-800">{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CheckatradeBanner />
      <CTASection />
    </>
  )
}
