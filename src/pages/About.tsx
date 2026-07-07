import { Container } from '../components/Container'
import { PageHeader } from '../components/PageHeader'
import { CTASection } from '../components/CTASection'
import { CheckatradeBanner } from '../components/CheckatradeBanner'
import { site } from '../data/site'
import { CheckIcon, MapPinIcon } from '../components/icons'

const portrait =
  'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&w=800&q=70'

const values = [
  'Turn up on time, every time',
  'Honest, upfront quotes with no hidden extras',
  'Respect for your home — clean up after every job',
  'Quality workmanship I stand behind',
]

const stats = [
  { value: '10+', label: 'Years hands-on experience' },
  { value: '100%', label: 'Local to East London' },
  { value: 'Free', label: 'No-obligation quotes' },
]

export function About() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="Meet Tony, your local handyman"
        intro="A friendly, dependable tradesman who genuinely enjoys sorting out the jobs other people find a hassle."
      />

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="overflow-hidden rounded-3xl shadow-sm">
              <img
                src={portrait}
                alt="Tony, independent handyman in East London"
                className="aspect-[4/5] h-full w-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">
                Hi, I&rsquo;m Tony
              </h2>
              <div className="mt-4 space-y-4 text-lg leading-relaxed text-ink-700">
                <p>
                  I&rsquo;m an independent handyman based right here in{' '}
                  {site.area}. Over the years I&rsquo;ve built up a broad set of
                  practical skills &mdash; light plumbing and electrics,
                  painting and decorating, carpentry, garden work and everything
                  in between.
                </p>
                <p>
                  What I love most is being the one reliable person my customers
                  can call for almost anything on their list. No big call-out
                  fees, no being passed between different trades, and no waiting
                  weeks for someone to show up.
                </p>
                <p>
                  Every job &mdash; large or small &mdash; gets the same care and
                  attention. If you&rsquo;re happy with the work, I&rsquo;d be
                  really grateful for a review on Checkatrade; it makes a real
                  difference to a small local business like mine.
                </p>
              </div>

              <ul className="mt-8 space-y-3">
                {values.map((v) => (
                  <li key={v} className="flex items-start gap-3">
                    <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" />
                    <span className="text-ink-800">{v}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 text-sm font-medium text-brand-700">
                <MapPinIcon className="h-4 w-4" />
                Covering {site.area} & surrounding areas
              </p>
            </div>
          </div>

          <div className="mt-16 grid gap-6 rounded-3xl bg-ink-50 p-8 sm:grid-cols-3 sm:p-10">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl font-bold text-brand-600 sm:text-4xl">
                  {s.value}
                </div>
                <div className="mt-1 text-sm text-ink-700">{s.label}</div>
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
