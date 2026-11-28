import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

interface Project {
  id: number
  number: string
  name: string
  category: string
  description: string
  tags: string[]
}

const projects: Project[] = [
  {
    id: 1,
    number: '01',
    name: 'Logistic Cube',
    category: 'Smart Logistics ERP Platform',
    description: 'A multi-tenant logistics platform for route optimization, cargo management, and end-to-end visibility across global sea routes.',
    tags: ['React', 'ERP', 'Logistics']
  },
  {
    id: 2,
    number: '02',
    name: 'MyCityA2Z',
    category: 'E-Commerce Application',
    description: 'A location-based, multi-tenant commerce experience with a responsive interface, SEO optimization, and a cross-functional frontend team.',
    tags: ['React', 'SEO', 'Commerce']
  },
  {
    id: 3,
    number: '03',
    name: 'MyCashBook',
    category: 'Finance Tracking Application',
    description: 'A personal finance platform with expense management, data visualization, and secure access powered by Firebase OTP authentication.',
    tags: ['React', 'Firebase', 'Charts']
  },
  {
    id: 4,
    number: '04',
    name: 'RM Barcode',
    category: 'Material Tracking System',
    description: 'A material tracking system for Vedanta Limited with REST API integrations, an optimized dashboard, and inventory management.',
    tags: ['REST API', 'Dashboard', 'Steel']
  },
  {
    id: 5,
    number: '05',
    name: 'LogNTrack',
    category: 'Employee Tracking System',
    description: 'An attendance and project tracking system with assignment workflows, time tracking, and comprehensive operational reporting.',
    tags: ['React', 'Reporting', 'HR Tech']
  },
  {
    id: 6,
    number: '06',
    name: 'KnackMeet',
    category: 'IT Collaboration Platform',
    description: 'A modular collaboration platform with state optimization and an accessible dark/light mode experience for distributed teams.',
    tags: ['Modules', 'State', 'Accessibility']
  }
]

const Work = () => {
  const [selectedProject, setSelectedProject] = useState<number | null>(1)

  return (
    <section id="work" className="py-20 px-4 sm:px-6 lg:px-8 bg-navy-900">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <div className="text-cyan-400 text-sm font-semibold tracking-wider uppercase mb-4">
            Selected work
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Products built for momentum.
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl">
            A selection of platforms and applications I've helped shape across logistics, commerce, finance, and collaboration.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <button
              key={project.id}
              onClick={() => setSelectedProject(project.id)}
              className={`text-left p-6 rounded-xl border transition-all hover:scale-105 transform ${
                selectedProject === project.id
                  ? 'bg-navy-700 border-cyan-400 cyan-glow'
                  : 'bg-navy-800 border-white/10 hover:border-cyan-400/50'
              }`}
            >
              <div className="space-y-4">
                {/* Number & Icon */}
                <div className="flex items-start justify-between">
                  <span className="text-5xl font-bold text-cyan-400/20">
                    {project.number}
                  </span>
                  <ArrowUpRight
                    size={24}
                    className={`${
                      selectedProject === project.id ? 'text-cyan-400' : 'text-slate-500'
                    }`}
                  />
                </div>

                {/* Project Name */}
                <h3 className="text-2xl font-bold">{project.name}</h3>

                {/* Category */}
                <p className="text-sm text-cyan-400 font-medium">
                  {project.category}
                </p>

                {/* Description */}
                <p className="text-slate-400 text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-navy-900 text-cyan-400 text-xs rounded-full border border-cyan-400/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Work
