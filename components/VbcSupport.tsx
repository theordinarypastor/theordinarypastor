import Link from 'next/link'

import { GIVEN_AND_PLEDGED, FIRST_MILESTONE, fmt, pct as getPct } from '@/lib/vbc'

const tiers = ['$10 a week', '$50 a week', '$5,000 a year', '$10,000 a year']

const thanks = [
  'Two days a week funded for two months to get started',
  'Carey’s RISE hub becoming a regional VBC hub in 2027',
  'Another church hub close to committing for February',
]

const prayers = [
  'For our new hub as it prepares to launch in February',
  'For talks about new hubs in Perth, the regions and online',
  'For the funds to continue two days a week through 2027',
  'For ten founding partners to help us grow to four days a week by the end of 2027',
]


export function VbcHero() {
  return (
    <section className="bg-warmwhite border-b border-stone-border">
      <div className="max-w-4xl mx-auto px-6 py-16 md:py-24">
        <p className="text-forest-glass text-xs uppercase tracking-widest font-sans font-semibold mb-6 pb-3 border-b border-forest-glass/40 max-w-md">
          Nicholas Lockwood &middot; WA Lead, Vocational Bible College
        </p>
        <h1 className="font-serif text-forest-glass text-5xl md:text-7xl font-semibold leading-none mb-4">
          Everyone can.
        </h1>
        <p className="font-serif italic text-forest-glass text-xl md:text-2xl mb-8">
          Know Jesus deeply. Help others know him too.
        </p>
        <div className="space-y-4 text-ink/85 leading-[1.8] text-[1.0625rem] max-w-xl mb-6">
          <p>
            Imagine a Western Australia where every community, however small or remote, has
            Christians like that. Even where the local church has no pastor.
          </p>
          <p>
            Christians who can open the Bible with someone, talk honestly about faith, sit with
            someone who&rsquo;s suffering and help people meet Jesus in the midst of it all.
          </p>
          <p>
            Christians who see how their ordinary lives fit into God&rsquo;s extraordinary purposes
            and have the courage, character and skills to live that out.
          </p>
        </div>
        <p className="font-serif text-forest-glass text-xl md:text-2xl font-semibold leading-snug mb-10">
          That&rsquo;s Jesus building his church.
          <br />
          VBC is here to help.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href="#vbc-pray"
            className="bg-forest-glass text-warmwhite text-sm font-medium px-6 py-3 rounded hover:opacity-90 transition-opacity text-center"
          >
            Pray with us
          </Link>
          <Link
            href="#vbc-give"
            className="border border-forest-glass text-forest-glass text-sm font-medium px-6 py-3 rounded hover:bg-forest-glass/5 transition-colors text-center"
          >
            Be part of it
          </Link>
        </div>
      </div>
    </section>
  )
}

export function VbcSupport() {
  const pct = getPct()

  return (
    <section className="bg-nave text-glasslight border-b border-stone-border">
      <div className="max-w-4xl mx-auto px-6 py-16 md:py-20">
        {/* The problem */}
        <div className="mb-14 max-w-2xl">
          <h2 className="font-serif text-2xl md:text-3xl font-medium mb-5">
            Are we asking each other to do things few of us have ever been taught how to do?
          </h2>
          <p className="text-glasslight/80 leading-[1.8] mb-4">
            We want people to share their faith, but who&rsquo;s helped them start that
            conversation? We encourage people to care for one another, but who&rsquo;s sat beside
            them as they learned to sit with a grieving friend? We know reading the Bible is
            God&rsquo;s way for us to know him, but who&rsquo;s shown people how the whole of his
            story fits together?
          </p>
          <p className="text-glasslight/80 leading-[1.8] mb-4">
            Vocational Bible College is here to help local churches across Perth and regional WA
            start training hubs. People study the Bible, theology and practical ministry together,
            with a mentor alongside, while they keep living, working and serving where they are.
          </p>
          <p className="text-glasslight/80 leading-[1.8]">
            Alongside the hubs, VBC Online serves people who can&rsquo;t get to a hub, or for whom a
            full-time, university-style theology degree isn&rsquo;t the right fit.{' '}
            <a
              href="https://www.vbc.edu.au"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#A6E3CC] underline underline-offset-2"
            >
              Check out VBC Online &rarr;
            </a>
          </p>
        </div>

        {/* Pray */}
        <div id="vbc-pray" className="scroll-mt-24 grid md:grid-cols-2 gap-10 mb-14">
          <div>
            <h2 className="font-serif text-3xl font-medium mb-6">Pray with us.</h2>
            <h3 className="font-serif text-lg text-[#A6E3CC] mb-3">Give thanks</h3>
            <ul className="space-y-2 text-glasslight/85 mb-6 list-disc pl-5 marker:text-[#A6E3CC]">
              {thanks.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <h3 className="font-serif text-lg text-[#A6E3CC] mb-3">Pray</h3>
            <ul className="space-y-2 text-glasslight/85 list-disc pl-5 marker:text-[#A6E3CC]">
              {prayers.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
          <div className="md:pt-14">
            <p className="text-glasslight/80 leading-[1.8] mb-4">
              Each month we send a short prayer letter with news and what to pray for. Sign up
              below, or scroll down to the prayer partnership section.
            </p>
            <Link
              href="#prayer"
              className="inline-block bg-[#A6E3CC] text-nave text-sm font-medium px-6 py-3 rounded hover:opacity-90 transition-opacity"
            >
              Send me prayer updates
            </Link>
          </div>
        </div>

        {/* Give */}
        <div
          id="vbc-give"
          className="scroll-mt-24 border border-[#A6E3CC]/60 rounded-lg p-6 md:p-8 bg-white/5"
        >
          <h2 className="font-serif text-2xl md:text-3xl font-medium text-[#A6E3CC] mb-5">
            Be part of what Jesus is building.
          </h2>

          <div
            className="h-3 rounded-full bg-white/15 overflow-hidden"
            role="progressbar"
            aria-valuenow={GIVEN_AND_PLEDGED}
            aria-valuemin={0}
            aria-valuemax={FIRST_MILESTONE}
            aria-label="Funds given and pledged"
          >
            <div className="h-full bg-[#A6E3CC]" style={{ width: `${pct}%` }} />
          </div>
          <div className="flex flex-col sm:flex-row sm:justify-between gap-1 text-sm mt-2 mb-8">
            <span>
              <strong className="text-[#A6E3CC]">{fmt(GIVEN_AND_PLEDGED)}</strong> given and
              pledged
            </span>
            <span>
              First milestone, two days a week:{' '}
              <strong className="text-[#A6E3CC]">{fmt(FIRST_MILESTONE)}</strong>
            </span>
          </div>

          <p className="text-glasslight/80 leading-[1.8] mb-6 max-w-2xl">
            This is a brand-new work, resourced from the ground up by people who want to see it
            happen. Two days a week lets us start hubs, train trainers and walk alongside churches
            across the state. With ten founding partners, we can grow to four.
          </p>

          <h3 className="font-serif text-xl text-[#A6E3CC] mb-3">Everyone can be part of it.</h3>
          <div className="flex flex-wrap gap-2 mb-4">
            {tiers.map((t) => (
              <span
                key={t}
                className="border border-[#A6E3CC] text-[#A6E3CC] text-sm font-semibold rounded px-3 py-1.5"
              >
                {t}
              </span>
            ))}
          </div>
          <p className="font-semibold text-[#A6E3CC] mb-8">
            Every gift of $2 or more is fully tax-deductible.
          </p>

          <h3 className="font-serif text-xl mb-3">How to give</h3>
          <p className="text-glasslight/80 leading-[1.8] mb-4">
            Until VBC has an online giving portal, please give by bank transfer:
          </p>
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 text-sm mb-6 max-w-md">
            <dt className="text-glasslight/60">Account name</dt>
            <dd>Vocational Bible College Ltd</dd>
            <dt className="text-glasslight/60">BSB</dt>
            <dd>032-278</dd>
            <dt className="text-glasslight/60">Account number</dt>
            <dd>694170</dd>
            <dt className="text-glasslight/60">Reference</dt>
            <dd>NL + your name</dd>
          </dl>
          <p className="text-glasslight/80 leading-[1.8] text-sm max-w-2xl">
            Then email{' '}
            <a
              href="mailto:finances@vbc.edu.au"
              className="text-[#A6E3CC] underline underline-offset-2"
            >
              finances@vbc.edu.au
            </a>{' '}
            with your name and address so VBC can send your tax receipt. If you&rsquo;re pledging a
            regular amount, let them know that too. Vocational Bible College Ltd is a Deductible
            Gift Recipient.
          </p>
          <Link
            href="/give"
            className="inline-block mt-6 bg-[#A6E3CC] text-nave text-sm font-medium px-6 py-3 rounded hover:opacity-90 transition-opacity"
          >
            Set up my gift &rarr;
          </Link>
        </div>
      </div>
    </section>
  )
}
