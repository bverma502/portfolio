import { Briefcase, Calendar, MapPin } from 'lucide-react'

interface ExperienceItem {
  id: number
  role: string
  company: string
  period: string
  location: string
  responsibilities: string[]
}

const experiences: ExperienceItem[] = [
  {
    id: 1,
    role: 'Sr. Frontend Developer',
    company: 'eTechCube LLP',
    period: '11/2025 — 05/2026',
    location: 'Jamshedpur, Jharkhand, India',
    responsibilities: [
      'Led the design, development, implementation, and management of robust software solutions.',
      'Proactively identified application performance bottlenecks and areas for improvement.',
      'Evaluated operational feasibility, security, and scalability of software designs.',
      'Contributed to frontend development and software solution delivery.'
    ]
  },
  {
    id: 2,
    role: 'React.js Developer · Frontend Team Lead',
    company: 'Daynil Group Solutions Pvt. Ltd.',
    period: '09/2020 — 09/2025',
    location: 'STPI Deoghar, Jharkhand, India',
    responsibilities: [
      'Designed and implemented reusable React.js components for scalable frontend applications.',
      'Built responsive user interfaces for web applications.',
      'Improved application load time by 30% through frontend optimization.',
      'Enhanced application performance using lazy loading and code splitting.',
      'Led frontend development activities and collaborated with teams to deliver software solutions.',
      'Worked on frontend applications involving REST APIs and modern React.js development practices.'
    ]
  },
  {
    id: 3,
    role: 'Software & Computer Application Faculty',
    company: 'NBCE Computer Education Centre',
    period: '01/2018 — 08/2020',
    location: 'Jaigaon, West Bengal, India',
    responsibilities: [
      'Taught computer fundamentals along with HTML, CSS, and JavaScript.',
      'Mentored more than 100 students.',
      'Managed institute operations and academic schedules.',
      'Collaborated with teams on software and collaborative projects.'
    ]
  }
]

const Experience = () => {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <div className="text-cyan-400 text-sm font-semibold tracking-wider uppercase mb-4">
            Experience
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold mb-6">
                The path so far.
              </h2>
              <p className="text-xl text-slate-400 max-w-3xl">
                From teaching the fundamentals to leading frontend delivery, every chapter has sharpened how I build and collaborate.
              </p>
            </div>
            <div className="flex items-center space-x-3 text-cyan-400">
              <Briefcase size={24} />
              <span className="text-2xl font-bold">5+ years</span>
              <span className="text-slate-400">in product development</span>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <div key={exp.id} className="relative">
              {/* Timeline Line */}
              {index !== experiences.length - 1 && (
                <div className="absolute left-4 top-12 bottom-0 w-0.5 bg-cyan-400/20 hidden sm:block" />
              )}

              {/* Experience Card */}
              <div className="flex flex-col sm:flex-row gap-6">
                {/* Timeline Marker */}
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 rounded-full bg-cyan-400 flex items-center justify-center relative z-10">
                    <div className="w-3 h-3 rounded-full bg-navy-950" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 bg-navy-800 rounded-xl p-6 sm:p-8 border border-white/10 hover:border-cyan-400/30 transition-all">
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="space-y-2">
                      <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                      <div className="flex flex-wrap items-center gap-3 text-slate-400">
                        <span className="text-cyan-400 font-semibold text-lg">{exp.company}</span>
                        <span className="text-slate-600">•</span>
                        <div className="flex items-center space-x-2">
                          <Calendar size={16} />
                          <span>{exp.period}</span>
                        </div>
                        <span className="text-slate-600 hidden sm:inline">•</span>
                        <div className="flex items-center space-x-2 w-full sm:w-auto">
                          <MapPin size={16} className="flex-shrink-0" />
                          <span className="text-sm">{exp.location}</span>
                        </div>
                      </div>
                    </div>

                    {/* Responsibilities */}
                    <ul className="space-y-3 mt-6">
                      {exp.responsibilities.map((resp, idx) => (
                        <li key={idx} className="flex items-start space-x-3 text-slate-300">
                          <span className="text-cyan-400 mt-1.5 flex-shrink-0">▹</span>
                          <span className="leading-relaxed">{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
