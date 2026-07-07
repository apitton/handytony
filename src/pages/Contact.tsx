import { useState } from 'react'
import type { FormEvent } from 'react'
import { Container } from '../components/Container'
import { PageHeader } from '../components/PageHeader'
import { site } from '../data/site'
import { services } from '../data/services'
import {
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  StarIcon,
} from '../components/icons'

const inputCls =
  'w-full rounded-lg border border-ink-200 bg-white px-4 py-2.5 text-ink-900 shadow-sm outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-200'

export function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') || '')
    const phone = String(data.get('phone') || '')
    const service = String(data.get('service') || '')
    const message = String(data.get('message') || '')

    const subject = `Handyman enquiry${service ? ` — ${service}` : ''}`
    const body = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Service: ${service}`,
      '',
      message,
    ].join('\n')

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Get a free quote"
        intro="Tell me what needs doing and I'll get back to you the same day. Call or text for the quickest response, or send the form below."
      />

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-5 lg:gap-14">
            {/* Contact details */}
            <div className="lg:col-span-2">
              <h2 className="text-xl font-bold text-ink-900">
                Contact details
              </h2>
              <ul className="mt-6 space-y-5">
                <li>
                  <a
                    href={site.phoneHref}
                    className="group flex items-start gap-4"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-500/10 text-brand-600">
                      <PhoneIcon className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-sm text-ink-600">
                        Call or text
                      </span>
                      <span className="block text-lg font-semibold text-ink-900 group-hover:text-brand-600">
                        {site.phone}
                      </span>
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="group flex items-start gap-4"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-500/10 text-brand-600">
                      <MailIcon className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-sm text-ink-600">Email</span>
                      <span className="block text-lg font-semibold text-ink-900 group-hover:text-brand-600">
                        {site.email}
                      </span>
                    </span>
                  </a>
                </li>
                <li className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-500/10 text-brand-600">
                    <MapPinIcon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-sm text-ink-600">Area</span>
                    <span className="block text-lg font-semibold text-ink-900">
                      {site.area} & surrounding areas
                    </span>
                  </span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-500/10 text-brand-600">
                    <ClockIcon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-sm text-ink-600">Hours</span>
                    <span className="block text-lg font-semibold text-ink-900">
                      Mon–Sat, 8am–6pm
                    </span>
                  </span>
                </li>
              </ul>

              {/* Checkatrade */}
              <div className="mt-8 rounded-2xl border border-brand-200 bg-brand-50 p-5">
                <div className="mb-2 flex gap-1 text-brand-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <StarIcon key={i} className="h-5 w-5" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-ink-700">
                  Already had me round? I&rsquo;d really appreciate a review on
                  Checkatrade &mdash; it only takes a minute and helps other
                  local people find me.
                </p>
                <a
                  href={site.checkatradeReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-600"
                >
                  <StarIcon className="h-4 w-4" />
                  Leave a review
                </a>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <div className="rounded-3xl border border-ink-100 bg-white p-6 shadow-sm sm:p-8">
                {sent ? (
                  <div className="py-10 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-500/10 text-brand-600">
                      <MailIcon className="h-7 w-7" />
                    </div>
                    <h3 className="mt-4 text-xl font-bold text-ink-900">
                      Thanks — your email is ready to send
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-ink-700">
                      Your email app should have opened with your enquiry.
                      Prefer to talk? Call or text me on{' '}
                      <a
                        href={site.phoneHref}
                        className="font-semibold text-brand-600"
                      >
                        {site.phone}
                      </a>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={() => setSent(false)}
                      className="mt-6 text-sm font-semibold text-brand-600 hover:text-brand-700"
                    >
                      Send another enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="name"
                          className="mb-1.5 block text-sm font-medium text-ink-800"
                        >
                          Your name
                        </label>
                        <input
                          id="name"
                          name="name"
                          required
                          className={inputCls}
                          placeholder="Jane Smith"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="phone"
                          className="mb-1.5 block text-sm font-medium text-ink-800"
                        >
                          Phone
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          className={inputCls}
                          placeholder="07…"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="service"
                        className="mb-1.5 block text-sm font-medium text-ink-800"
                      >
                        What do you need doing?
                      </label>
                      <select id="service" name="service" className={inputCls}>
                        <option value="">Choose a service…</option>
                        {services.map((s) => (
                          <option key={s.slug} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                        <option value="Something else">Something else</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="mb-1.5 block text-sm font-medium text-ink-800"
                      >
                        Details
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        required
                        className={inputCls}
                        placeholder="Tell me a bit about the job…"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-600 sm:w-auto"
                    >
                      <MailIcon className="h-4 w-4" />
                      Send enquiry
                    </button>
                    <p className="text-xs text-ink-500">
                      This opens your email app with the details filled in. You
                      can also just call or text {site.phone}.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
