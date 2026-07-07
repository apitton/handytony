import type { ReactNode } from 'react'
import { Container } from './Container'

export function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
}) {
  return (
    <section className="border-b border-ink-100 bg-ink-50">
      <Container className="py-16 sm:py-20">
        {eyebrow && (
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-2 max-w-3xl text-4xl font-bold tracking-tight text-ink-900 sm:text-5xl">
          {title}
        </h1>
        {intro && (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-700">
            {intro}
          </p>
        )}
      </Container>
    </section>
  )
}
