import { NextResponse, type NextRequest } from 'next/server'

// Password gate for the hidden VBC demo pages only. The rest of the site is untouched.
// Only a SHA-256 hash of the password lives here, never the password itself.
const DEMO_HASH = '225c5c793c634f1a22cd8be82ed699161f7c5a8039e4f8263c916dc4ee9439a8'

async function sha256(text: string) {
  const data = new TextEncoder().encode(text)
  const buf = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('')
}

export async function middleware(req: NextRequest) {
  const auth = req.headers.get('authorization') || ''
  if (auth.startsWith('Basic ')) {
    try {
      const decoded = atob(auth.slice(6))
      const pass = decoded.slice(decoded.indexOf(':') + 1)
      if ((await sha256(pass)) === DEMO_HASH) return NextResponse.next()
    } catch {
      // fall through to the challenge
    }
  }
  return new NextResponse('This demo is password protected. Ask Nicholas Lockwood for access.', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="VBC demo (any name, then the password)", charset="UTF-8"',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  })
}

export const config = { matcher: ['/vbc-demo', '/vbc-demo/:path*'] }
