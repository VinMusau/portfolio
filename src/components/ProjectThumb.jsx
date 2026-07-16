export default function ProjectThumb({ image, alt }) {
  if (image) {
    return (
      <div className="aspect-[4/3] w-full overflow-hidden rounded-md border border-line bg-line/30 sm:w-40">
        <img src={image} alt={alt} className="h-full w-full object-cover" loading="lazy" />
      </div>
    )
  }

  return (
    <div className="bg-grid relative aspect-[4/3] w-full overflow-hidden rounded-md border border-dashed border-line sm:w-40">
      <Corner className="left-1.5 top-1.5" />
      <Corner className="right-1.5 top-1.5 rotate-90" />
      <Corner className="bottom-1.5 left-1.5 -rotate-90" />
      <Corner className="bottom-1.5 right-1.5 rotate-180" />
      <div className="absolute inset-0 flex items-center justify-center bg-paper/60">
        <span className="font-mono text-[10px] uppercase tracking-wide text-slate">no preview</span>
      </div>
    </div>
  )
}

function Corner({ className }) {
  return (
    <svg
      viewBox="0 0 12 12"
      className={`absolute h-3 w-3 text-slate/60 ${className}`}
      fill="none"
    >
      <path d="M0 0H6M0 0V6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}