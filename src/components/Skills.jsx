import { skills } from '../data.js'

export default function Skills() {
  return (
    <section id="skills" className="border-b border-line">
      <div className="mx-auto max-w-content px-6 py-20">
        <h2 className="font-display text-2xl font-semibold tracking-tight">Skills</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {skills.map((group) => (
            <div key={group.category}>
              <h3 className="font-mono text-xs uppercase tracking-widest text-slate">{group.category}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="rounded border border-line px-2.5 py-1 text-sm">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
