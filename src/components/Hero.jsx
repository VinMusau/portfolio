import { profile } from '../data.js'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-line">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="relative mx-auto max-w-content px-6 py-24 sm:py-32">
        <p className="font-mono text-xs uppercase tracking-widest text-pine">~/{profile.role.toLowerCase().replace(/\s+/g, '-')}</p>
        <h1 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          {profile.name}
        </h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate">{profile.pitch}</p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="rounded-md bg-ink px-5 py-2.5 font-mono text-sm text-paper transition-colors hover:bg-pine"
          >
            View projects
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="rounded-md border border-line px-5 py-2.5 font-mono text-sm transition-colors hover:border-ink"
          >
            {profile.email}
          </a>
        </div>
      </div>
    </section>
  )
}
