import type { Metadata } from 'next'
import GiveForm from './GiveForm'

export const metadata: Metadata = {
  title: 'Partner with Nicholas',
  description:
    'Give to support Nicholas Lockwood’s work as WA Lead for Vocational Bible College. Gifts of $2 or more are tax-deductible.',
}

export default function GivePage() {
  return <GiveForm />
}
