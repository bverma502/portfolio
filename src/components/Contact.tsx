import { Mail, Phone, MapPin, Linkedin } from 'lucide-react'

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-navy-800 rounded-2xl p-8 sm:p-12 lg:p-16 border border-white/10 cyan-glow">
          <div className="max-w-3xl mx-auto text-center">
            {/* Section Header */}
            <div className="mb-12">
              <div className="text-cyan-400 text-sm font-semibold tracking-wider uppercase mb-4">
                Let's connect
              </div>
              <h2 className="text-4xl sm:text-5xl font-bold mb-6">
                Have a product in mind?
                <br />
                Let's make it real.
              </h2>
            </div>

            {/* CTA Button */}
            <a
              href="mailto:bverma502@gmail.com"
              className="inline-flex items-center space-x-3 px-10 py-5 bg-cyan-400 text-navy-950 rounded-lg font-bold text-lg hover:bg-cyan-300 hover:scale-105 transform transition-all mb-12"
            >
              <Mail size={24} />
              <span>Start a conversation</span>
            </a>

            {/* Contact Details */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
              <a
                href="mailto:bverma502@gmail.com"
                className="flex flex-col items-center space-y-3 p-4 rounded-lg hover:bg-navy-700 transition-all group"
              >
                <Mail className="text-cyan-400 group-hover:scale-110 transition-transform" size={24} />
                <span className="text-sm text-slate-400 group-hover:text-cyan-400">bverma502@gmail.com</span>
              </a>

              <a
                href="tel:+917209456232"
                className="flex flex-col items-center space-y-3 p-4 rounded-lg hover:bg-navy-700 transition-all group"
              >
                <Phone className="text-cyan-400 group-hover:scale-110 transition-transform" size={24} />
                <span className="text-sm text-slate-400 group-hover:text-cyan-400">+91 72094 56232</span>
              </a>

              <div className="flex flex-col items-center space-y-3 p-4 rounded-lg">
                <MapPin className="text-cyan-400" size={24} />
                <span className="text-sm text-slate-400">Kestopur, Kolkata, India</span>
              </div>

              <a
                href="https://linkedin.com/in/birendra-kumar-verma-b67867a4/"
                className="flex flex-col items-center space-y-3 p-4 rounded-lg hover:bg-navy-700 transition-all group"
              >
                <Linkedin className="text-cyan-400 group-hover:scale-110 transition-transform" size={24} />
                <span className="text-sm text-slate-400 group-hover:text-cyan-400">LinkedIn Profile</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
