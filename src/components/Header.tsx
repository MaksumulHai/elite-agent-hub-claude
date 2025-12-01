import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Hard Facts', path: '/hard-facts' },
    { name: 'How It Works', path: '/how-it-works' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'FAQ', path: '/faq' },
    { name: 'ROI Calculator', path: '/roi-calculator' },
  ];

  return (
    <header className="bg-primary-navy text-white sticky top-0 z-50 shadow-lg">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <img src="/images/logo.svg" alt="Elite Agent Hub" className="h-12 w-12" />
            <span className="text-2xl font-bold">Elite Agent Hub</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-medium transition-all duration-200 ${
                  isActive(link.path)
                    ? 'text-neon-blue border-b-2 border-neon-blue'
                    : 'hover:text-neon-blue'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/book-demo"
              className="bg-cta-gold text-primary-navy px-6 py-2 rounded-lg font-bold hover:shadow-glow-strong hover:scale-105 transition-all duration-300"
            >
              Book Demo
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {mobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-2 font-medium transition-colors ${
                  isActive(link.path) ? 'text-neon-blue' : 'hover:text-neon-blue'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/book-demo"
              onClick={() => setMobileMenuOpen(false)}
              className="block bg-cta-gold text-primary-navy px-6 py-3 rounded-lg font-bold text-center hover:shadow-glow-strong transition-all duration-300"
            >
              Book Demo
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
