import { Link } from 'react-router-dom'
import { site } from '../data/site'

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="group inline-flex items-center gap-2.5">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-500 text-white shadow-sm transition group-hover:bg-brand-600">
        {/* wrench icon */}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-5 w-5"
          aria-hidden="true"
        >
          <path
            d="M14.7 6.3a4 4 0 0 0-5.4 5.2L4 16.8a2 2 0 0 0 2.8 2.8l5.3-5.3a4 4 0 0 0 5.2-5.4l-2.4 2.4-2.1-.6-.6-2.1 2.5-2.3Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span
        className={`text-lg font-bold tracking-tight ${
          light ? 'text-white' : 'text-ink-900'
        }`}
      >
        Handy<span className="text-brand-500">Tony</span>
      </span>
      <span className="sr-only">{site.name} home</span>
    </Link>
  )
}
