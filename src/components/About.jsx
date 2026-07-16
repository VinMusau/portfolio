import { about, profile } from '../data.js'

export default function About() {
  return (
    <section id="about" className="border-b border-line">
      <div className="mx-auto max-w-content px-6 py-20">
        <h2 className="font-display text-2xl font-semibold tracking-tight">About</h2>
        <div className="mt-6 grid gap-8 sm:grid-cols-[1fr_auto]">
          <div className="max-w-xl space-y-4 text-[15px] leading-relaxed text-slate">
            {about.split('\n\n').map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
          {profile.location && (
            <p className="whitespace-nowrap font-mono text-xs text-slate">{profile.location}</p>
          )}
        </div>
      </div>
    </section>
  )
}
