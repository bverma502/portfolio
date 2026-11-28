import { Layers, Sparkles } from 'lucide-react'

const About = () => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-navy-900">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <div className="text-cyan-400 text-sm font-semibold tracking-wider uppercase mb-4">
            How I think
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Good software feels inevitable.
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl leading-relaxed">
            I care about the space where product thinking, visual clarity, and engineering discipline meet. 
            My goal is to make interfaces feel simple for the people using them—and dependable for the teams maintaining them.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Systems over screens */}
          <div className="bg-navy-800 rounded-xl p-8 border border-white/10 hover:border-cyan-400/30 transition-all group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-lg bg-cyan-400/10 flex items-center justify-center group-hover:bg-cyan-400/20 transition-all">
                <Layers className="text-cyan-400" size={24} />
              </div>
              <h3 className="text-2xl font-bold">Systems over screens</h3>
              <p className="text-slate-400 leading-relaxed">
                Reusable components and scalable foundations that keep products consistent.
              </p>
            </div>
          </div>

          {/* Curious by default */}
          <div className="bg-navy-800 rounded-xl p-8 border border-white/10 hover:border-cyan-400/30 transition-all group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-lg bg-cyan-400/10 flex items-center justify-center group-hover:bg-cyan-400/20 transition-all">
                <Sparkles className="text-cyan-400" size={24} />
              </div>
              <h3 className="text-2xl font-bold">Curious by default</h3>
              <p className="text-slate-400 leading-relaxed">
                Exploring Generative AI and Agentic AI to build smarter workflows.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
