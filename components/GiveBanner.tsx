import Link from 'next/link'
import { GIVEN_AND_PLEDGED, FIRST_MILESTONE, fmt, pct } from '@/lib/vbc'

export default function GiveBanner() {
  return (
    <section className="bg-forest-glass text-warmwhite">
      <div className="max-w-4xl mx-auto px-6 py-5 flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
        <div className="flex-1">
          <p className="font-serif text-lg leading-snug">
            Heard about Nicholas&rsquo;s new role and keen to partner?
          </p>
          <div className="mt-2 flex items-center gap-3 text-sm">
            <div
              className="h-2 flex-1 max-w-xs rounded-full bg-white/25 overflow-hidden"
              role="progressbar"
              aria-valuenow={GIVEN_AND_PLEDGED}
              aria-valuemin={0}
              aria-valuemax={FIRST_MILESTONE}
              aria-label="Funds given and pledged"
            >
              <div className="h-full bg-warmwhite" style={{ width: `${pct()}%` }} />
            </div>
            <span className="text-warmwhite/85 whitespace-nowrap">
              {fmt(GIVEN_AND_PLEDGED)} of {fmt(FIRST_MILESTONE)}
            </span>
          </div>
        </div>
        <Link
          href="/give"
          className="bg-warmwhite text-forest-glass text-sm font-semibold px-6 py-3 rounded hover:opacity-90 transition-opacity text-center shrink-0"
        >
          Here&rsquo;s how to give &rarr;
        </Link>
      </div>
    </section>
  )
}
