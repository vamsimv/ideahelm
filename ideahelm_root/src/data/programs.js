const KEY = 'ih_programs_v2'

export const DEFAULT_PROGRAMS = [
  {
    id: '1',
    title: 'Startup Launchpad Program',
    tagline: 'Alone we build ideas. Together, we build impact.',
    cardDesc: 'Alone we build ideas. Together, we build impact.',
    banner: '/banners/startup-launchpad.png',
    googleFormUrl: 'https://forms.google.com',
    about: [
      'The Startup Launchpad Program is a collaborative initiative designed to bring together aspiring entrepreneurs, innovators, and problem-solvers under one unified community. It serves as a platform where ideas are not just discussed — but validated, built, and launched into real-world ventures.',
      'This program focuses on fostering a culture of co-creation, where individuals can connect, collaborate, and transform their ideas into impactful startups. By combining diverse skills, perspectives, and experiences, we enable members to accelerate their entrepreneurial journey with the power of community.'
    ],
    whoCanEnroll: [
      'Aspiring entrepreneurs with ideas but no team',
      'Skilled individuals looking to join or build startups',
      'Students and fresh graduates exploring entrepreneurship',
      'Anyone passionate about startups and innovation'
    ],
    whatYouGet: [
      'Access to a community of driven startup builders',
      'Structured guidance from idea to execution',
      'Peer reviews, feedback loops, and accountability',
      'Connections with like-minded founders and builders'
    ]
  },
  {
    id: '2',
    title: 'Career Kickstart Program',
    tagline: 'Start early. Build real skills. Land the job you deserve.',
    cardDesc: 'Start early. Build real skills. Land the job you deserve.',
    banner: '/banners/career-kickstart.png',
    googleFormUrl: 'https://forms.google.com',
    about: [
      'The Career Kickstart Program is built for students and fresh graduates who want to break into the software industry. We compress years of trial and error into focused, actionable learning paths guided by real community experience.',
      'Whether you are aiming for your first software role or want to level up your skills, this program gives you the community, structured guidance, and the peer network to get there faster than going it alone.'
    ],
    whoCanEnroll: [
      'Students in engineering, computer science or related fields',
      'Fresh graduates looking for their first tech role',
      'Career changers wanting to move into software',
      'Self-taught developers wanting structure and community'
    ],
    whatYouGet: [
      'Clear roadmap from learning to landing your first role',
      'A community of peers on the same journey',
      'Guidance on building projects that matter to employers',
      'Support and accountability from the IdeaHelm network'
    ]
  },
  {
    id: '3',
    title: 'English Communication & Career Readiness Program',
    tagline: 'Speak with confidence. Grow with purpose.',
    cardDesc: 'Speak with confidence. Grow with purpose.',
    banner: '/banners/english-communication.png',
    googleFormUrl: 'https://forms.google.com',
    about: [
      'The English Communication & Career Readiness Program is designed to help you build the communication skills and professional confidence needed to thrive in today\'s competitive job market.',
      'From spoken English to professional writing, interview preparation to workplace communication — this program covers every dimension of career readiness to help you present your best self to the world.'
    ],
    whoCanEnroll: [
      'Students preparing for campus placements and interviews',
      'Fresh graduates entering the professional world',
      'Working professionals looking to improve communication',
      'Anyone wanting to build confidence in English communication'
    ],
    whatYouGet: [
      'Practical spoken English and professional writing skills',
      'Interview preparation and mock sessions',
      'Resume building and LinkedIn profile guidance',
      'Career confidence through community practice and feedback'
    ]
  },
  {
    id: '4',
    title: 'Value Loop Program',
    tagline: 'Spend once. Benefit twice.',
    cardDesc: 'Spend once. Benefit twice.',
    banner: '/banners/value-loop.png',
    googleFormUrl: 'https://forms.google.com',
    about: [
      'Money is one of the greatest tools you have — yet most people spend it once and watch it disappear. At IdeaHelm, we think you deserve better. Every rupee you spend should have the potential to come back to you as rewards and benefits.',
      'That\'s exactly what the Value Loop Program is built for — exclusively for our IdeaHelm family. It\'s our way of giving back to the people who trust us, by turning your everyday purchases into a cycle of continuous support and rewards.'
    ],
    whoCanEnroll: [
      'IdeaHelm community members',
      'Students and professionals looking for smart spending benefits',
      'Anyone who wants their everyday expenses to work for them',
      'People interested in building wealth through smart habits'
    ],
    whatYouGet: [
      'Rewards on everyday purchases and spending',
      'Access to exclusive IdeaHelm community benefits',
      'A smarter approach to money and spending habits',
      'Continuous value from your everyday expenses'
    ]
  }
]

export function getPrograms() {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return JSON.parse(raw)
  } catch {}
  return DEFAULT_PROGRAMS
}

export function savePrograms(list) {
  localStorage.setItem(KEY, JSON.stringify(list))
}

export function addProgram(data) {
  const list = getPrograms()
  const newItem = { ...data, id: String(Date.now()) }
  const updated = [...list, newItem]
  savePrograms(updated)
  return updated
}

export function updateProgram(id, data) {
  const updated = getPrograms().map(p => p.id === id ? { ...p, ...data } : p)
  savePrograms(updated)
  return updated
}

export function deleteProgram(id) {
  const updated = getPrograms().filter(p => p.id !== id)
  savePrograms(updated)
  return updated
}

export function getProgramById(id) {
  return getPrograms().find(p => p.id === id) || null
}
