import { Container } from './Container'
import { Button } from './Button'
import { site } from '../data/site'
import { MailIcon, PhoneIcon } from './icons'

export function CTASection() {
  return (
    <section className="bg-ink-900">
      <Container className="py-16 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Got a job that needs doing?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-ink-200">
          Free, no-obligation quotes across {site.area}. Call or drop me a line
          and I&rsquo;ll get back to you the same day.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href={site.phoneHref} variant="primary">
            <PhoneIcon className="h-4 w-4" />
            Call {site.phone}
          </Button>
          <Button href={`mailto:${site.email}`} variant="white">
            <MailIcon className="h-4 w-4" />
            {site.email}
          </Button>
        </div>
      </Container>
    </section>
  )
}
