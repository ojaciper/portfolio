import { ArrowUpRight } from 'lucide-react'
import { backendProjects } from '../../data/backend'

export function Backend() {
  return (
    <section id="backend" aria-labelledby="backend-title" className="scroll-mt-24">
      <div className="mx-auto w-full max-w-5xl px-5 py-20 sm:px-8 md:py-28">
        <p className="text-[0.72rem] font-medium tracking-[0.18em] text-faint uppercase">APIs</p>
        <h2 id="backend-title" className="mt-4 text-[clamp(2.15rem,4.2vw,3.2rem)] leading-[1.15]">
          Backend I&apos;ve built.
        </h2>

        <ul className="mt-14 border-t border-line">
          {backendProjects.map((project, index) => (
            <li key={project.title} className="border-b border-line py-8 md:py-10">
              <div className="grid gap-3 md:grid-cols-[12.5rem_minmax(0,1fr)] md:gap-12">
                <p className="text-[0.68rem] font-medium tracking-[0.16em] text-faint uppercase">
                  {String(index + 1).padStart(2, '0')} — FastAPI
                </p>
                <div>
                  <h3 className="font-sans text-lg font-semibold tracking-normal text-fg">{project.title}</h3>
                  <p className="mt-1 text-sm text-muted">{project.subtitle}</p>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">{project.summary}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <li key={item}>
                        <span className="inline-flex rounded-md border border-line px-2 py-1 text-xs text-muted">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-white/[0.06] px-3 py-1.5 text-sm text-fg transition duration-200 hover:bg-white/10"
                      >
                        {link.label}
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
