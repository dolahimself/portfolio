import { Link } from 'react-router'
import { beyondWork } from '../content/beyond-work'

/** Three columns under a centred title, laid out like the "Beyond Design" section on ryanbreaultux.com/about. */
export function BeyondWork() {
  return (
    <section aria-labelledby="beyond-heading" className="mt-24 border-t border-line pt-20">
      <h2
        id="beyond-heading"
        className="text-center text-4xl font-bold tracking-[-0.02em]"
      >
        Beyond Work
      </h2>
      <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-10">
        {beyondWork.map((item) => (
          <div key={item.title}>
            <h3 className="text-2xl tracking-[-0.02em]">{item.title}</h3>
            <p className="mt-4 leading-relaxed">
              {item.text}
              {item.link && (
                <>
                  {' '}
                  {item.link.href.startsWith('/') ? (
                    <Link to={item.link.href} className="text-accent hover:underline">
                      {item.link.label}
                    </Link>
                  ) : (
                    <a
                      href={item.link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-accent hover:underline"
                    >
                      {item.link.label}
                    </a>
                  )}
                </>
              )}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
