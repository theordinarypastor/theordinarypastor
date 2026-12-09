// Update these as gifts and pledges come in.
// Counts toward the $66,000 first-year goal: $8,000 of the $16,000 gift (salary half; the other $8,000 is held cash buffer) + $900/month x 12.
export const GIVEN_AND_PLEDGED = 18800
export const FIRST_MILESTONE = 66000

export const BANK = {
  accountName: 'Vocational Bible College Ltd',
  bsb: '032-278',
  accountNumber: '694170',
}

export const FINANCE_EMAIL = 'finances@vbc.edu.au'

export const fmt = (n: number) => `$${n.toLocaleString('en-AU')}`
export const pct = () => Math.min(100, Math.round((GIVEN_AND_PLEDGED / FIRST_MILESTONE) * 100))
export const VBC_URL = 'https://www.vbc.edu.au'
