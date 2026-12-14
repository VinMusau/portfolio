// Maps a skill's display name (as used in data.js) to its devicon path.
// Logos are fetched at runtime from the devicon CDN — nothing to install.
// A name with no entry here just renders as a plain text chip; an entry
// whose image fails to load (renamed icon, offline CDN) also falls back
// to plain text via the onError handler in Skills.jsx, so a bad or
// missing mapping never shows a broken-image icon.
const DEVICON_BASE = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons'

const PATHS = {
  JavaScript: 'javascript/javascript-original.svg',
  TypeScript: 'typescript/typescript-original.svg',
  Java: 'java/java-original.svg',
  PHP: 'php/php-original.svg',
  React: 'react/react-original.svg',
  'Tailwind CSS': 'tailwindcss/tailwindcss-original.svg',
  Vite: 'vitejs/vitejs-original.svg',
  Vue: 'vuejs/vuejs-original.svg',
  Laravel: 'laravel/laravel-original.svg',
  PostgreSQL: 'postgresql/postgresql-original.svg',
  MySQL: 'mysql/mysql-original.svg',
  'Spring Boot': 'spring/spring-original.svg',
  Git: 'git/git-original.svg',
  Docker: 'docker/docker-original.svg',
  Linux: 'linux/linux-original.svg',
  'Node.js': 'nodejs/nodejs-original.svg',
  'Express': 'express/express-plain.svg',
  'MongoDB': 'mongodb/mongodb-original.svg',
  'C#': 'csharp/csharp-original.svg',
  '.NET': 'dotnetcore/dotnetcore-original.svg'
}

export function skillLogoUrl(name) {
  const path = PATHS[name]
  return path ? `${DEVICON_BASE}/${path}` : null
}
