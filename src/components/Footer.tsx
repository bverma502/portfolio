const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-navy-900 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-center md:text-left">
            <p className="text-slate-400">
              © {currentYear} Birendra Kumar Verma. Built with intention.
            </p>
          </div>
          <div className="text-center md:text-right">
            <p className="text-slate-500 text-sm">
              Frontend Developer · React enthusiast
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
