import { Link } from 'react-router'

export function NotFound() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-24 md:px-8">
      <title>Page not found</title>
      <h1 className="text-4xl font-bold tracking-[-0.02em]">Page not found</h1>
      <p className="mt-4">That page doesn't exist, or it has moved.</p>
      <Link to="/" className="mt-8 inline-block text-accent underline">
        Back to my work
      </Link>
    </section>
  )
}
