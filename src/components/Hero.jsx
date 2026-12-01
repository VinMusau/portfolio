import { profile, skills, projects } from '../data.js'

export default function Hero() {
  const [firstName, ...rest] = profile.name.split(' ')
  const lastName = rest.join(' ')
  const liveCount = projects.filter((p) => p.status === 'live').length
  // one representative item per skill category, so the stack line shows
  // breadth across layers (language, frontend, backend, tooling) rather
  // than an arbitrary slice
  const topStack = skills.map((group) => group.items[0])

  return (
    <section id="top" className="border-b border-line">
      <div className="mx-auto grid max-w-content gap-10 px-6 py-20 sm:py-28 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-6">
        {/* Left: identity */}
        <div>
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-slate">
            <span className="h-1.5 w-1.5 rounded-full bg-pine" />
            {profile.role} · {profile.location}
          </p>

          <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
            {firstName}
            {lastName && (
              <>
                <br />
                <span className="text-pine">{lastName}</span>
              </>
            )}
          </h1>

          <p className="mt-6 max-w-md text-lg leading-relaxed text-slate">{profile.pitch}</p>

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

        {/* Right: a manifest of real facts, styled like a terminal readout.
            Mirrors the ~/projects/ and status-dot language used elsewhere
            on the site, so the hero reads as part of the same system. */}
        <div className="rounded-lg border border-line bg-ink font-mono text-[13px] text-paper/90 shadow-sm">
          <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="ml-2 text-white/40">~/about.sh</span>
          </div>
          <dl className="space-y-2.5 px-4 py-4">
            <Row label="role">{profile.role}</Row>
            <Row label="stack">{topStack.join(' · ')}</Row>
            <Row label="shipped">
              {liveCount} live project{liveCount === 1 ? '' : 's'}
            </Row>
            <Row label="based">{profile.location}</Row>
          </dl>
          <div className="border-t border-white/10 px-4 py-3 text-white/60">
            <span className="text-pine">➜</span> ready to build
            <span className="animate-blink ml-0.5">_</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Row({ label, children }) {
  return (
    <div className="flex gap-3">
      <dt className="w-16 shrink-0 text-white/40">{label}</dt>
      <dd className="text-paper">{children}</dd>
    </div>
  )
}
