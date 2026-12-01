import { skills } from '../data.js'
import { skillLogoUrl } from '../skillIcons.js'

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
                  <SkillChip key={item} name={item} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function SkillChip({ name }) {
  const logo = skillLogoUrl(name)

  return (
    <li className="flex items-center gap-1.5 rounded border border-line px-2.5 py-1 text-sm">
      {logo && (
        <img
          src={logo}
          alt=""
          className="h-4 w-4 shrink-0"
          loading="lazy"
          // A bad slug or an offline CDN just drops the icon — the text
          // label alone still reads fine, so nothing visibly breaks.
          onError={(e) => {
            e.currentTarget.style.display = 'none'
          }}
        />
      )}
      {name}
    </li>
  )
}
