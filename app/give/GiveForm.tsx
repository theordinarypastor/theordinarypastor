'use client'

import { useMemo, useState } from 'react'
import { BANK, FINANCE_EMAIL, FIRST_MILESTONE, GIVEN_AND_PLEDGED, VBC_URL, fmt, pct } from '@/lib/vbc'

const FREQUENCIES = ['one-off gift', 'each week', 'each month', 'each year'] as const

function CopyRow({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <div className="flex items-center justify-between gap-4 py-2 border-b border-stone-border last:border-0">
      <div>
        <p className="text-xs text-mortar">{label}</p>
        <p className="text-ink font-medium">{value}</p>
      </div>
      <button
        type="button"
        onClick={() => {
          navigator.clipboard?.writeText(value)
          setCopied(true)
          setTimeout(() => setCopied(false), 1500)
        }}
        className="text-sm text-forest-glass border border-forest-glass/50 rounded px-3 py-1 hover:bg-forest-glass/5"
      >
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  )
}

export default function GiveForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [address, setAddress] = useState('')
  const [amount, setAmount] = useState('')
  const [frequency, setFrequency] = useState<(typeof FREQUENCIES)[number]>('each month')
  const [anonymous, setAnonymous] = useState(false)
  const [copied, setCopied] = useState(false)

  const reference = `NL ${name.trim() || 'your name'}`.slice(0, 18)

  const subject = `Gift for Nicholas Lockwood (NL) — ${name.trim() || 'new supporter'}`
  const body = useMemo(
    () =>
      [
        'Hi VBC finance team,',
        '',
        `I'd like to support Nicholas Lockwood's work as WA Lead for Vocational Bible College.`,
        '',
        `Name: ${name || '[your name]'}`,
        `Email (for my tax receipts): ${email || '[your email]'}`,
        address.trim() ? `Postal address: ${address.trim()}` : null,
        `Amount: $${amount || '[amount]'} ${frequency}`,
        `Bank transfer reference: ${reference}`,
        anonymous ? 'Please keep my gift anonymous to Nicholas.' : '',
        '',
        'Thank you!',
      ]
        .filter((l): l is string => l !== null)
        .filter((l, i, a) => !(l === '' && a[i - 1] === ''))
        .join('\n'),
    [name, email, address, amount, frequency, anonymous, reference],
  )

  const enc = { to: encodeURIComponent(FINANCE_EMAIL), su: encodeURIComponent(subject), body: encodeURIComponent(body) }
  const mailto = `mailto:${FINANCE_EMAIL}?subject=${enc.su}&body=${enc.body}`
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${enc.to}&su=${enc.su}&body=${enc.body}`
  const outlook = `https://outlook.live.com/mail/0/deeplink/compose?to=${enc.to}&subject=${enc.su}&body=${enc.body}`

  return (
    <div className="max-w-2xl mx-auto px-6 py-14 md:py-20">
      <p className="text-forest-glass text-xs uppercase tracking-widest font-semibold mb-4">
        Nicholas &amp; Katherine Lockwood &middot; Vocational Bible College WA
      </p>
      <h1 className="font-serif text-forest-glass text-4xl md:text-5xl font-semibold mb-4">
        Be part of what Jesus is building.
      </h1>
      <p className="text-ink/80 leading-[1.8] mb-8">
        Thank you for wanting to partner with us. Giving is fully tax-deductible and takes two
        quick steps: a bank transfer, then an email to VBC so they can send your tax receipt.
      </p>

      {/* Progress */}
      <div className="mb-10">
        <div className="h-3 rounded-full bg-limestone overflow-hidden border border-stone-border">
          <div className="h-full bg-forest-glass" style={{ width: `${pct()}%` }} />
        </div>
        <div className="flex flex-col sm:flex-row sm:justify-between gap-1 text-sm mt-2 text-ink/80">
          <span>
            <strong className="text-forest-glass">{fmt(GIVEN_AND_PLEDGED)}</strong> given and pledged
          </span>
          <span>
            First milestone, two days a week:{' '}
            <strong className="text-forest-glass">{fmt(FIRST_MILESTONE)}</strong>
          </span>
        </div>
        <p className="text-sm text-ink/70 mt-3">
          From $10 a week to $10,000 a year, everyone can be part of it. Every gift of $2 or more
          is fully tax-deductible.
        </p>
      </div>

      {/* Step 1 */}
      <div className="border border-stone-border rounded-lg p-6 bg-warmwhite mb-5">
        <h2 className="font-serif text-xl text-ink mb-1">1. Make a bank transfer</h2>
        <p className="text-sm text-mortar mb-4">
          Set it up as a one-off or recurring transfer in your banking app.
        </p>
        <CopyRow label="Account name" value={BANK.accountName} />
        <CopyRow label="BSB" value={BANK.bsb} />
        <CopyRow label="Account number" value={BANK.accountNumber} />
        <CopyRow label="Reference" value={reference} />
      </div>

      {/* Step 2 */}
      <div className="border border-stone-border rounded-lg p-6 bg-warmwhite">
        <h2 className="font-serif text-xl text-ink mb-1">2. Let VBC know</h2>
        <p className="text-sm text-mortar mb-5">
          Fill this in and we&rsquo;ll write the email to {FINANCE_EMAIL} for you. Nothing is
          sent or stored by this website.
        </p>

        <div className="grid gap-4 mb-5">
          <label className="text-sm text-ink">
            Your name
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full bg-white border border-stone-border rounded px-3 h-11 focus:outline-none focus:border-forest-glass"
            />
          </label>
          <label className="text-sm text-ink">
            Email (for your tax receipts)
            <input
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full bg-white border border-stone-border rounded px-3 h-11 focus:outline-none focus:border-forest-glass"
            />
          </label>
          <label className="text-sm text-ink">
            Postal address <span className="text-mortar">(optional)</span>
            <input
              autoComplete="street-address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="mt-1 w-full bg-white border border-stone-border rounded px-3 h-11 focus:outline-none focus:border-forest-glass"
            />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="text-sm text-ink">
              Amount ($)
              <input
                inputMode="decimal"
                value={amount}
                onChange={(e) => setAmount(e.target.value.replace(/[^0-9.,]/g, ''))}
                className="mt-1 w-full bg-white border border-stone-border rounded px-3 h-11 focus:outline-none focus:border-forest-glass"
              />
            </label>
            <label className="text-sm text-ink">
              How often
              <select
                value={frequency}
                onChange={(e) => setFrequency(e.target.value as (typeof FREQUENCIES)[number])}
                className="mt-1 w-full bg-white border border-stone-border rounded px-3 h-11 focus:outline-none focus:border-forest-glass"
              >
                {FREQUENCIES.map((f) => (
                  <option key={f}>{f}</option>
                ))}
              </select>
            </label>
          </div>
          <label className="flex items-center gap-2 text-sm text-ink">
            <input
              type="checkbox"
              checked={anonymous}
              onChange={(e) => setAnonymous(e.target.checked)}
            />
            Keep my gift anonymous to Nicholas
          </label>
        </div>

        <p className="text-sm text-ink mb-2">Open the email in:</p>
        <div className="grid grid-cols-3 gap-3 mb-3">
          {[
            { label: 'Gmail', href: gmail, external: true },
            { label: 'Outlook', href: outlook, external: true },
            { label: 'Mail app', href: mailto, external: false },
          ].map((o) => (
            <a
              key={o.label}
              href={o.href}
              {...(o.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="bg-forest-glass text-warmwhite text-sm font-medium px-3 py-3 rounded hover:opacity-90 text-center"
            >
              {o.label}
            </a>
          ))}
        </div>
        <div>
          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(`To: ${FINANCE_EMAIL}\nSubject: ${subject}\n\n${body}`)
              setCopied(true)
              setTimeout(() => setCopied(false), 1500)
            }}
            className="w-full border border-forest-glass text-forest-glass text-sm font-medium px-6 py-3 rounded hover:bg-forest-glass/5"
          >
            {copied ? 'Copied' : 'Copy the email text instead'}
          </button>
        </div>

        <pre className="mt-5 whitespace-pre-wrap text-xs text-ink/70 bg-limestone rounded p-4 border border-stone-border font-sans">
{`To: ${FINANCE_EMAIL}
Subject: ${subject}

${body}`}
        </pre>
      </div>

      <p className="text-xs text-mortar mt-6">
        <a
          href={VBC_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-ink"
        >
          Vocational Bible College Ltd
        </a>{' '}
        is a Deductible Gift Recipient. Gifts of $2 or more are
        tax-deductible.
      </p>
    </div>
  )
}
