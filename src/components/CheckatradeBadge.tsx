import { site } from '../data/site'
import { StarIcon } from './icons'

/*
 * Clickable Checkatrade badge that links straight to Tony's review page.
 * The logo mark (blue rounded tile + white tick) and wordmark are recreated
 * inline so the badge is self-contained and matches Checkatrade's branding.
 */
export function CheckatradeBadge({ className = '' }: { className?: string }) {
  return (
    <a
      href={site.checkatradeReviewUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="See and leave reviews on our Checkatrade page"
      className={`group inline-flex items-center gap-3 rounded-xl bg-white px-4 py-2.5 shadow-md ring-1 ring-black/5 transition hover:shadow-lg ${className}`}
    >
      {/* Checkatrade logo mark */}
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1478be]">
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
          <path
            d="m5 12.5 4 4L19 6.5"
            stroke="#fff"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>

      <span className="flex flex-col leading-tight">
        <span className="text-[15px] font-extrabold tracking-tight text-[#12324f]">
          Checka<span className="text-[#1478be]">trade</span>
        </span>
        <span className="flex items-center gap-1">
          <span className="flex text-brand-500">
            {Array.from({ length: 5 }).map((_, i) => (
              <StarIcon key={i} className="h-3 w-3" />
            ))}
          </span>
          <span className="text-[11px] font-medium text-ink-600 group-hover:text-brand-600">
            Read our reviews
          </span>
        </span>
      </span>
    </a>
  )
}
