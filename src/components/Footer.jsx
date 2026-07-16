import { profile } from '../data.js'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-content flex-wrap items-center justify-between gap-2 px-6 py-6 font-mono text-xs text-slate">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>built with React + Tailwind</span>
      </div>
    </footer>
  )
}
