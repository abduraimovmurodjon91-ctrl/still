import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 text-center">
      <p className="font-mono text-7xl text-gold">404</p>
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <p className="max-w-sm text-muted">
        This page doesnt exist or has moved lets get you back to the board
      </p>
      <Link href="/" className="rounded-lg bg-gold px-4 py-2 font-medium text-black transition-opacity hover:opacity-90">
        Back to home
      </Link>
    </main>
  )
}