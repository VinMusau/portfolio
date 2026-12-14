
export const profile = {
  name: 'Musau Vincent',
  role: 'Software Developer',
  pitch: 'Building digital scalable and immersive experiences with clarity and purpose.',
  location: 'Nairobi, Kenya', 
  email: 'vincent.musau404@gmail.com',
  github: 'https://github.com/VinMusau',
  linkedin: 'https://linkedin.com/in/vincent-john-b883a1209',
  resumeUrl: 'https://docs.google.com/document/d/1mtKfrtHXLnCQCoWy4u-2LPcwlgRDduLF/edit?usp=sharing&ouid=105329656525337174112&rtpof=true&sd=true', 
}

export const about = `My journey started with the fundamentals of algorithms and data structures, 
but my passion lies in shipping production-ready code. 
I bridge the gap between academic theory and real-world application, 
ensuring that every system I build is scalable, maintainable, 
and visually striking.

I work across Java/Spring Boot, Laravel, React, Vue, TypeScript, Python and SQL. 
I focus on reliable workflows, secure authentication, data isolation, automation and maintainable systems that 
solve real business problems.`

// status: 'live' (shipped, in use) | 'wip' (in progress) | 'archived' (done, not maintained)
export const projects = [
  {
    slug: 'tourism',
    name: 'OnPoint-Travel',
    status: 'live',
    summary: 'A comprehensive travel agency start-up website with booking systems, tour packages',
    stack: ['React', 'Node', 'PostgreSQL'],
    image: '/projects/onpoint.png',
    demoUrl: 'https://onpointtravel.vercel.app/',
    codeUrl: 'https://github.com/VinMusau/wildwestadv',
  },
  {
    slug: 'efficiency',
    name: 'TeamFlow',
    status: 'live',
    summary: 'A collaborative project and Task Management Application for teams to streamline their workflow and enhance productivity.',
    stack: ['React', 'Tailwind', 'Node', 'MongoDB', 'Express'],
    image: '/projects/teamflow.png',
    demoUrl: 'https://teamflow-six-phi.vercel.app/',
    codeUrl: 'https://github.com/VinMusau/teamflow',
  },
  {
    slug: 'ticketing',
    name: 'TikitiHub',
    status: 'live',
    summary: 'Self-hosted event ticket manager with organiser dashboard and user portal for ticket purchases.',
    stack: ['Spring', 'React', 'MySQL'],
    image: '/projects/tikitihub.png',
    demoUrl: '',
    codeUrl: 'https://github.com/VinMusau/tikitiHub',
  },
  {
    slug: 'old-portfolio',
    name: 'portfolio-v1',
    status: 'archived',
    summary: 'The first version of this site. Kept around as a record of where things started.',
    stack: ['HTML', 'CSS'],
    image: '/projects/portfoliov1.png',
    demoUrl: 'https://musauvincent.vercel.app/',
    codeUrl: 'https://github.com/VinMusau/musauvincent',
  },
]

export const skills = [
  { category: 'Languages', items: ['TypeScript', 'JavaScript', 'Java', 'SQL', 'PHP', 'C#'] },
  { category: 'Frontend', items: ['React', 'Tailwind CSS', 'Vite', 'Vue'] },
  { category: 'Backend', items: ['Java', 'PHP', 'PostgreSQL', 'MySQL', 'REST APIs', 'Spring Boot', 'Laravel', 'C#', '.NET'] },
  { category: 'Tools', items: ['Git', 'Docker', 'Linux', 'Node.js', 'Express', 'MongoDB'] },
]
