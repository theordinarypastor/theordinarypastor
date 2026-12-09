// Update these as gifts and pledges come in.
export const GIVEN_AND_PLEDGED = 26800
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
