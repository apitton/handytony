import { Container } from '../components/Container'
import { PageHeader } from '../components/PageHeader'
import { CTASection } from '../components/CTASection'
import { CheckatradeBanner } from '../components/CheckatradeBanner'

/*
 * Dynamic gallery.
 *
 * Every image dropped into `src/images/gallery/` is picked up automatically at
 * build time — no code changes needed. Add or remove files and the grid updates.
 *
 * Filenames become captions:
 *   "03-socket-and-light-upgrades.jpg"  ->  "Socket and light upgrades"
 * An optional leading "NN-" number just controls the order and is stripped.
 */
const modules = import.meta.glob<{ default: string }>(
  '../images/gallery/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG}',
  { eager: true },
)

function filenameToCaption(path: string): string {
  const file = path.split('/').pop() ?? path
  const base = file.replace(/\.[^.]+$/, '') // drop extension
  const withoutOrder = base.replace(/^\d+[-_]/, '') // drop leading "01-"
  const words = withoutOrder.replace(/[-_]+/g, ' ').trim()
  return words.charAt(0).toUpperCase() + words.slice(1)
}

const images = Object.entries(modules)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([path, mod]) => ({
    src: mod.default,
    caption: filenameToCaption(path),
  }))

// Give the layout some rhythm: make roughly every fourth tile taller.
function spanFor(index: number): string {
  return index % 4 === 0 ? 'lg:row-span-2' : ''
}

export function Gallery() {
  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="A look at recent work"
        intro="A snapshot of the kind of jobs I take on around East London homes — from quick fixes to weekend projects."
      />

      <section className="py-16 sm:py-20">
        <Container>
          {images.length === 0 ? (
            <p className="mx-auto max-w-xl text-center text-ink-700">
              Photos coming soon — check back shortly.
            </p>
          ) : (
            <div className="grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {images.map((item, i) => (
                <figure
                  key={item.src}
                  className={`group relative overflow-hidden rounded-2xl bg-ink-100 shadow-sm ${spanFor(
                    i,
                  )}`}
                >
                  <img
                    src={item.src}
                    alt={item.caption}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" />
                  <figcaption className="absolute inset-x-0 bottom-0 p-4 text-sm font-medium text-white">
                    {item.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}

          <p className="mx-auto mt-12 max-w-2xl text-center text-ink-700">
            Photos shown are representative of the services offered. Want to see
            something specific before you book? Just ask when you get in touch.
          </p>
        </Container>
      </section>

      <CheckatradeBanner />
      <CTASection />
    </>
  )
}
