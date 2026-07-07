import { Container } from './Container'
import { site } from '../data/site'
import { ArrowRightIcon, StarIcon } from './icons'

export function CheckatradeBanner() {
  return (
    <section className="py-16">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-500 to-brand-700 px-6 py-12 text-white shadow-lg sm:px-12">
          <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <div className="mb-3 flex gap-1 text-brand-100">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} className="h-5 w-5" />
                ))}
              </div>
              <h2 className="text-2xl font-bold sm:text-3xl">
                Happy with the work? Leave a review!
              </h2>
              <p className="mt-3 text-base leading-relaxed text-brand-50">
                Hi, how are you? I&rsquo;ve created a review section on
                Checkatrade &mdash; if you have a minute, don&rsquo;t hesitate to
                leave a review. It really helps a small independent trader like
                me. Thank you!
              </p>
            </div>
            <a
              href={site.checkatradeReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-700 shadow-sm transition hover:bg-brand-50"
            >
              Leave a Checkatrade review
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  )
}
