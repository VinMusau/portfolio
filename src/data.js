
export const profile = {
  name: 'Musau Vincent',
  role: 'Software Developer',
  pitch: 'Building digital scalable and immersive experiences with clarity and purpose.',
  location: 'Nairobi, Kenya', 
  email: 'vincent.musau404@gmail.com',
  github: 'https://github.com/VinMusau',
  linkedin: 'https://linkedin.com/in/vincent-john',
  resumeUrl: '', 
}

export const about = `My journey started with the fundamentals of algorithms and data structures, 
but my passion lies in shipping production-ready code. 
I bridge the gap between academic theory and real-world application, 
ensuring that every system I build is scalable, maintainable, 
and visually striking.

Second paragraph: current focus, what you're learning, or what kind of work
you're looking for next.`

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
    slug: 'safety',
    name: 'Terra-go',
    status: 'live',
    summary: 'A UI template for the Terra Go application for child tracking and location updates with live maps',
    stack: ['React', 'Tailwind'],
    image: '/projects/terrago.png',
    demoUrl: 'https://demo.goterrago.com/',
    codeUrl: 'https://github.com/VinMusau/Go-Experience',
  },
  {
    slug: 'ticketing',
    name: 'TikitiHub',
    status: 'wip',
    summary: 'Self-hosted event ticket manager with organiser dashboard and user portal for ticket purchases.',
    stack: ['Spring', 'React', 'MySQL'],
    image: '',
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
  { category: 'Languages', items: ['JavaScript', 'TypeScript', 'Java', 'SQL', 'PHP'] },
  { category: 'Frontend', items: ['React', 'Tailwind CSS', 'Vite', 'Vue'] },
  { category: 'Backend', items: ['Laravel', 'PostgreSQL/ MySQL', 'REST APIs', 'Spring Boot'] },
  { category: 'Tools', items: ['Git', 'Docker', 'Linux'] },
]
