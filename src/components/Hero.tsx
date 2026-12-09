import { ArrowRight, Mail, MapPin,  } from 'lucide-react'
// import {Zap} from 'lucide-react'

const Hero = () => {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 grid-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            {/* Availability Pill */}
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 text-sm font-medium">
              <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
              <span>Available for frontend opportunities</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
              Building interfaces{' '}
              <span className="text-gradient">that move people.</span>
            </h1>

            {/* Introduction */}
            <p className="text-lg sm:text-xl text-slate-400 leading-relaxed max-w-2xl">
              I'm Birendra Kumar Verma, a Senior Frontend Developer with 5+ years of experience 
              turning complex product ideas into fast, thoughtful, and scalable digital experiences.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#work"
                className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-cyan-400 text-navy-950 rounded-lg font-semibold hover:bg-cyan-300 hover:scale-105 transform transition-all"
              >
                <span>Explore my work</span>
                <ArrowRight size={20} />
              </a>
              <a
                href="mailto:bverma502@gmail.com"
                className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-navy-800 text-white rounded-lg font-semibold hover:bg-navy-700 border border-white/10"
              >
                <Mail size={20} />
                <span>Get in touch</span>
              </a>
            </div>

            {/* Supporting Details */}
            <div className="flex flex-wrap gap-6 text-sm text-slate-400">
              <div className="flex items-center space-x-2">
                <MapPin size={16} className="text-cyan-400" />
                <span>Kestopur, Kolkata, WB, India</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-cyan-400">•</span>
                <span>React · JavaScript · Redux</span>
              </div>
            </div>
          </div>

          {/* Right Column - Profile Card */}
          <div className="relative">
            <div className="bg-navy-800 rounded-2xl p-8 border border-white/10 cyan-glow relative overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0 grid-background"></div>
              </div>

              {/* Content */}
              <div className="relative space-y-6">
                {/* Monogram */}
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center font-bold text-3xl text-navy-950">
                  BK
                </div>

                {/* Role */}
                <div className="text-cyan-400 text-sm font-medium tracking-wide uppercase">
                  Frontend / Product Engineering
                </div>

                {/* Name */}
                <h2 className="text-3xl font-bold">Birendra Kumar Verma</h2>

                {/* Description */}
                <p className="text-slate-400 leading-relaxed">
                  Crafting clean systems, high-performance interfaces, and useful software for real-world teams.
                </p>

                {/* Metadata */}
                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10">
                  <div>
                    <div className="text-cyan-400 font-semibold">5+ years</div>
                    <div className="text-xs text-slate-500">Experience</div>
                  </div>
                  <div>
                    <div className="text-cyan-400 font-semibold">React</div>
                    <div className="text-xs text-slate-500">Specialist</div>
                  </div>
                  <div>
                    <div className="text-cyan-400 font-semibold">AI</div>
                    <div className="text-xs text-slate-500">Curious</div>
                  </div>
                </div>
              </div>

              {/* Performance Badge */}
              {/* <div className="absolute -top-4 -right-4 bg-navy-700 border-2 border-cyan-400 rounded-xl px-4 py-2 shadow-xl">
                <div className="flex items-center space-x-2">
                  <Zap size={16} className="text-cyan-400" />
                  <div>
                    <div className="text-xs text-slate-400">Performance</div>
                    <div className="text-cyan-400 font-bold">+30% faster</div>
                  </div>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
