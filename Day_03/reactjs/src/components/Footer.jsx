export function Footer() {
  return (
    <>
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Brand Column */}
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-white tracking-wide">MyProject</h2>
            <p className="text-sm leading-relaxed">
              Building lightweight web applications with Vite and Tailwind CSS.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider">Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#features" className="hover:text-white transition-colors">Features</a>
              </li>
              <li>
                <a href="#docs" className="hover:text-white transition-colors">Documentation</a>
              </li>
              <li>
                <a href="#github" className="hover:text-white transition-colors">GitHub</a>
              </li>
            </ul>
          </div>

          {/* Contact / Info */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider">Contact</h3>
            <p className="text-sm">
              Have questions? Open an issue on our repository or reach out via email.
            </p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-slate-800 text-xs flex flex-col md:flex-row justify-between items-center gap-4">
          <p>&copy; {new Date().getFullYear()} MyProject. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
    </>
  )
}
