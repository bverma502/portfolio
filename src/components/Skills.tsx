const primarySkills = [
  'React.js',
  'JavaScript',
  'Redux',
  'React Hooks',
  'Next.js',
  'REST APIs',
  'Axios',
  'HTML & CSS',
  'Bootstrap',
  'Webpack',
  'JWT Auth',
  'Firebase OTP',
  'Git & GitLab',
  'Django REST'
]

const secondarySkills = [
  'Basic Django',
  'PostgreSQL',
  'PHP',
  'MVC Architecture',
  'Swagger',
  'Payment Gateway Integration',
  'AI-assisted coding',
  'Prompt Engineering',
  'Generative AI',
  'Agentic AI'
]

const Skills = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-12">
          <div className="text-cyan-400 text-sm font-semibold tracking-wider uppercase mb-4">
            Toolkit
          </div>
        </div>

        {/* Primary Skills */}
        <div className="mb-12">
          <div className="flex flex-wrap gap-3">
            {primarySkills.map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 bg-navy-800 text-white rounded-full border border-cyan-400/30 hover:bg-navy-700 hover:border-cyan-400 transition-all text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Secondary Skills */}
        <div>
          <h3 className="text-slate-400 font-medium mb-4">Also familiar with</h3>
          <div className="flex flex-wrap gap-3">
            {secondarySkills.map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 bg-navy-900 text-slate-400 rounded-full border border-white/10 hover:border-cyan-400/30 hover:text-cyan-400 transition-all text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
