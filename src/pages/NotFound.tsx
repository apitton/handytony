import { Container } from '../components/Container'
import { Button } from '../components/Button'

export function NotFound() {
  return (
    <Container className="py-28 text-center">
      <p className="text-sm font-semibold text-brand-600">404</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-ink-900">
        Page not found
      </h1>
      <p className="mx-auto mt-4 max-w-md text-ink-700">
        Sorry, we couldn&rsquo;t find that page. Let&rsquo;s get you back on
        track.
      </p>
      <div className="mt-8">
        <Button to="/" variant="primary">
          Back to home
        </Button>
      </div>
    </Container>
  )
}
