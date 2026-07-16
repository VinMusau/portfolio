import ProjectThumb from './ProjectThumb.jsx'

const STATUS = {
  live: { label: 'live', dot: 'bg-pine', text: 'text-pine' },
  wip: { label: 'in progress', dot: 'bg-amber', text: 'text-amber' },
  archived: { label: 'archived', dot: 'bg-slate', text: 'text-slate' },
}

export default function ProjectCard({ project }) {
  const status = STATUS[project.status] ?? STATUS.archived

  return (
    <article className="group flex flex-col gap-4 border-b border-line py-6 first:pt-0 last:border-b-0 sm:flex-row">
      <ProjectThumb image={project.image} alt={`${project.name} screenshot`} />

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="font-mono text-base">
            <span className="text-slate">~/projects/</span>
            <span className="font-medium text-ink">{project.name}</span>
          </h3>
          <span className={`inline-flex items-center gap-1.5 font-mono text-xs ${status.text}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
            {status.label}
          </span>
        </div>

        <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-slate">{project.summary}</p>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <ul className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li key={tech} className="rounded border border-line px-2 py-0.5 font-mono text-xs text-slate">
                {tech}
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-4 font-mono text-xs">
            {project.demoUrl && (
              <a href={project.demoUrl} target="_blank" rel="noreferrer" className="text-pine hover:underline">
                demo →
              </a>
            )}
            {project.codeUrl && (
              <a href={project.codeUrl} target="_blank" rel="noreferrer" className="hover:underline">
                source →
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}