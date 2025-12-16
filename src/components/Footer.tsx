import { Mail, MapPin, Instagram, Twitter, Linkedin, Github, ExternalLink, Sparkles } from 'lucide-react';

export function Footer() {
  return (
    <footer className="px-4 md:px-8 py-20 relative bg-black border-t-8 border-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <div className="bg-white border-4 border-white p-4 inline-block mb-6 relative">
              <div className="absolute -top-2 -left-2 w-4 h-4 bg-white rounded-full" style={{ boxShadow: '0 0 20px 5px rgba(255,255,255,0.8)' }}></div>
              <h3 className="text-black uppercase tracking-tight">GDG VIT Pune</h3>
            </div>

            <p className="text-white mb-6 max-w-md">
              A constellation of developers navigating the galaxy of technology. Building the future, 
              one commit at a time.
            </p>

            <div className="space-y-3">
              <div className="flex items-center gap-3 border-4 border-white p-3">
                <Mail className="w-5 h-5 text-white flex-shrink-0" strokeWidth={3} />
                <span className="text-white uppercase tracking-wide">gdg@vitpune.edu.in</span>
              </div>

              <div className="flex items-center gap-3 border-4 border-white p-3">
                <MapPin className="w-5 h-5 text-white flex-shrink-0" strokeWidth={3} />
                <span className="text-white uppercase tracking-wide">VIT Pune, Maharashtra</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div className="bg-white border-4 border-white px-4 py-2 inline-block mb-6">
              <h4 className="text-black uppercase tracking-wider">Quick Links</h4>
            </div>

            <ul className="space-y-3">
              {['About', 'Events', 'Projects', 'Team', 'Blog', 'Resources'].map((link) => (
                <li key={link}>
                  <a 
                    href={`#${link.toLowerCase()}`}
                    className="text-white uppercase tracking-wide hover:underline flex items-center gap-2 group"
                  >
                    <ExternalLink className="w-4 h-4" strokeWidth={3} />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div>
            <div className="bg-white border-4 border-white px-4 py-2 inline-block mb-6">
              <h4 className="text-black uppercase tracking-wider">Community</h4>
            </div>

            <ul className="space-y-3">
              {['Join Discord', 'GitHub Org', 'Code of Conduct', 'FAQ', 'Contact Us'].map((link) => (
                <li key={link}>
                  <a 
                    href="#"
                    className="text-white uppercase tracking-wide hover:underline flex items-center gap-2 group"
                  >
                    <Sparkles className="w-4 h-4" strokeWidth={3} />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social Links */}
        <div className="border-t-4 border-white pt-8 mb-8">
          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <button className="bg-white text-black border-4 border-white p-4 hover:bg-black hover:text-white transition-colors">
              <Instagram className="w-6 h-6" strokeWidth={3} />
            </button>
            <button className="bg-white text-black border-4 border-white p-4 hover:bg-black hover:text-white transition-colors">
              <Twitter className="w-6 h-6" strokeWidth={3} />
            </button>
            <button className="bg-white text-black border-4 border-white p-4 hover:bg-black hover:text-white transition-colors">
              <Linkedin className="w-6 h-6" strokeWidth={3} />
            </button>
            <button className="bg-white text-black border-4 border-white p-4 hover:bg-black hover:text-white transition-colors">
              <Github className="w-6 h-6" strokeWidth={3} />
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t-4 border-white">
          <div className="bg-white border-4 border-white px-6 py-3">
            <p className="text-black uppercase tracking-wider">
              © 2025 GDG VIT Pune
            </p>
          </div>

          <div className="flex flex-wrap gap-4 text-center">
            <a href="#" className="text-white uppercase tracking-wide hover:underline">Privacy Policy</a>
            <span className="text-white">•</span>
            <a href="#" className="text-white uppercase tracking-wide hover:underline">Terms of Service</a>
            <span className="text-white">•</span>
            <a href="#" className="text-white uppercase tracking-wide hover:underline">Accessibility</a>
          </div>
        </div>

        {/* Powered by tag */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 border-4 border-white px-6 py-3">
            <Sparkles className="w-5 h-5 text-white" strokeWidth={3} />
            <span className="text-white uppercase tracking-wider">Powered by Innovation & Community</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
