import { profile } from '../data.js'

export default function Contact() {
  return (
    <section id="contact">
      <div className="mx-auto max-w-content px-6 py-20">
        <h2 className="font-display text-2xl font-semibold tracking-tight">Contact</h2>
        <p className="mt-3 max-w-md text-[15px] leading-relaxed text-slate">
          The fastest way to reach me is email. I'm always open to hearing about interesting problems.
        </p>
        <div className="mt-6 flex flex-wrap gap-4 font-mono text-sm">
          <a href={`mailto:${profile.email}`} className="rounded-md bg-ink px-5 py-2.5 text-paper transition-colors hover:bg-pine">
            {profile.email}
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="rounded-md border border-line px-5 py-2.5 transition-colors hover:border-ink">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="rounded-md border border-line px-5 py-2.5 transition-colors hover:border-ink">
            LinkedIn
          </a>
          {profile.resumeUrl && (
            <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="rounded-md border border-line px-5 py-2.5 transition-colors hover:border-ink">
              Resume
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
