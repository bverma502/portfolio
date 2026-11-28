import { GraduationCap, Award, Languages } from 'lucide-react'

const educationData = [
  {
    degree: 'GNIIT — Software Engineering',
    details: 'Vocational, Dual Qualification Program',
    institution: 'NIIT Academic Council',
    location: 'NIIT Asansol, West Bengal'
  },
  {
    degree: 'Bachelor of Arts',
    details: 'Degree',
    institution: 'Madhupur College, Madhupur',
    location: 'Madhupur, Deoghar, Jharkhand'
  },
  {
    degree: 'Senior Secondary Education (12th)',
    details: '2012',
    institution: 'Dr. N.U.Y College Fulkaha Madhepura',
    location: 'Fulkaha, Madhepura'
  },
  {
    degree: 'Secondary Education (10th)',
    details: '2009',
    institution: 'MLG High School, Madhupur',
    location: 'Madhupur, Deoghar, Jharkhand'
  }
]

const certifications = [
  'Certificate in Professional Skills for IT Software Development',
  'Protocols and Internetworking Standards'
]

const languages = [
  { language: 'Hindi', level: 'Native' },
  { language: 'English', level: 'Native' }
]

const Education = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-navy-900">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <div className="text-cyan-400 text-sm font-semibold tracking-wider uppercase mb-4">
            Education & more
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Always learning.
            <br />
            Always sharing.
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl">
            A foundation in software engineering, a love for teaching, and a practical approach to every new technology.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Education */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <GraduationCap className="text-cyan-400" size={24} />
              <h3 className="text-2xl font-bold">Education</h3>
            </div>
            <div className="space-y-6">
              {educationData.map((edu, index) => (
                <div
                  key={index}
                  className="bg-navy-800 rounded-lg p-6 border border-white/10 hover:border-cyan-400/30 transition-all"
                >
                  <h4 className="font-bold text-lg mb-1">{edu.degree}</h4>
                  <p className="text-cyan-400 text-sm mb-2">{edu.details}</p>
                  <p className="text-slate-400 text-sm">{edu.institution}</p>
                  <p className="text-slate-500 text-xs mt-1">{edu.location}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications & Languages */}
          <div className="space-y-12">
            {/* Certifications */}
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <Award className="text-cyan-400" size={24} />
                <h3 className="text-2xl font-bold">Certifications</h3>
              </div>
              <div className="space-y-4">
                {certifications.map((cert, index) => (
                  <div
                    key={index}
                    className="bg-navy-800 rounded-lg p-4 border border-white/10 hover:border-cyan-400/30 transition-all"
                  >
                    <p className="text-slate-300 leading-relaxed">{cert}</p>
                    <p className="text-slate-500 text-xs mt-2">Academic Council of NIIT, Asansol, West Bengal</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <Languages className="text-cyan-400" size={24} />
                <h3 className="text-2xl font-bold">Languages</h3>
              </div>
              <div className="flex gap-4">
                {languages.map((lang, index) => (
                  <div
                    key={index}
                    className="bg-navy-800 rounded-lg px-6 py-4 border border-white/10 flex-1"
                  >
                    <p className="font-semibold text-lg">{lang.language}</p>
                    <p className="text-cyan-400 text-sm">{lang.level}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Interests */}
            <div className="bg-gradient-to-br from-cyan-400/10 to-navy-800 rounded-xl p-6 border border-cyan-400/20">
              <h4 className="font-bold text-lg mb-3 text-cyan-400">Technology Enthusiast</h4>
              <p className="text-slate-300 leading-relaxed">
                Passionate about developing scalable applications and exploring new technologies in frontend development.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education
