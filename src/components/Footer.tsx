import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary-navy text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img src="/images/logo.svg" alt="Elite Agent Hub" className="h-10 w-10" />
              <span className="text-xl font-bold">Elite Agent Hub</span>
            </div>
            <p className="text-gray-300 text-sm">
              Never miss another customer with our 24/7 AI receptionist.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-neon-blue transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/hard-facts" className="text-gray-300 hover:text-neon-blue transition-colors">
                  Hard Facts
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="text-gray-300 hover:text-neon-blue transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="text-gray-300 hover:text-neon-blue transition-colors">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-bold text-lg mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/faq" className="text-gray-300 hover:text-neon-blue transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/roi-calculator" className="text-gray-300 hover:text-neon-blue transition-colors">
                  ROI Calculator
                </Link>
              </li>
              <li>
                <Link to="/book-demo" className="text-gray-300 hover:text-neon-blue transition-colors">
                  Book Demo
                </Link>
              </li>
              <li>
                <Link to="/legal" className="text-gray-300 hover:text-neon-blue transition-colors">
                  Legal
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-4">Get Started</h3>
            <Link
              to="/book-demo"
              className="inline-block bg-cta-gold text-primary-navy px-6 py-3 rounded-lg font-bold hover:shadow-glow-strong hover:scale-105 transition-all duration-300"
            >
              Book a Demo
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {currentYear} Elite Agent Hub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
