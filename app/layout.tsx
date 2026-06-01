import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "NGO Management System",
  description: "Waste collection and distribution platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen flex flex-col">
        {/* Global Header */}
        <header className="bg-white shadow-md sticky top-0 z-50 backdrop-blur-sm bg-white/95">
          <div className="container mx-auto px-4 sm:px-6 lg:px-4">
            <div className="flex justify-between items-center py-4">
              {/* Logo/Brand */}
              <div className="flex items-center space-x-2">
                <div className="w-14 h-11 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center shadow-lg ">
                  <span className="text-white font-bold text-xl">NGO</span>
                </div>
                <h2 className="text-xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                  Management System
                </h2>
              </div>

              {/* Navigation */}
              <nav className="hidden md:flex space-x-1">
                <NavLink href="/">Home</NavLink>
                <NavLink href="/donor">Donor</NavLink>
                <NavLink href="/request">Request</NavLink>
                <NavLink href="/login">Login</NavLink>
                <NavLink href="/dashboard">Dashboard</NavLink>
              </nav>

              {/* Mobile Menu Button */}
              <button className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors">
                <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </header>

        {/* Page Content - REMOVED container and padding classes */}
        <main className="flex-grow">
          <div className="animate-fadeIn">
            {children}
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-gray-900 text-white mt-auto">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {/* About Section */}
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-green-400">About Us</h3>
                <p className="text-gray-400 text-sm">
                  Empowering communities through efficient waste management and resource distribution.
                </p>
              </div>

              {/* Quick Links */}
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-green-400">Quick Links</h3>
                <ul className="space-y-2 text-sm">
                  <li><Link href="/about" className="text-gray-400 hover:text-green-400 transition-colors">About</Link></li>
                  <li><Link href="/contact" className="text-gray-400 hover:text-green-400 transition-colors">Contact</Link></li>
                  <li><Link href="/privacy" className="text-gray-400 hover:text-green-400 transition-colors">Privacy Policy</Link></li>
                </ul>
              </div>

              {/* Contact Info */}
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-green-400">Contact</h3>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>📧 support@ngo-system.org</li>
                  <li>📞 +1 (555) 123-4567</li>
                  <li>📍 123 Green Street, Eco City</li>
                </ul>
              </div>

              {/* Social Links */}
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-green-400">Follow Us</h3>
                <div className="flex space-x-4">
                  <SocialIcon href="#" icon="facebook" />
                  <SocialIcon href="#" icon="twitter" />
                  <SocialIcon href="#" icon="linkedin" />
                  <SocialIcon href="#" icon="instagram" />
                </div>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-gray-800 mt-8 pt-8 text-center">
              <p className="text-gray-400 text-sm">
                © {new Date().getFullYear()} NGO Management System. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}

// Navigation Link Component
function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="px-4 py-2 rounded-lg text-gray-700 font-medium hover:bg-green-50 hover:text-green-600 transition-all duration-200 relative group"
    >
      {children}
      <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-green-500 transition-all duration-300 group-hover:w-full"></span>
    </Link>
  );
}

// Social Icon Component
function SocialIcon({ href, icon }: { href: string; icon: string }) {
  const icons = {
    facebook: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
      </svg>
    ),
    twitter: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
      </svg>
    ),
    linkedin: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 4a2 2 0 100 4 2 2 0 000-4z" />
      </svg>
    ),
    instagram: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M16 3.75h-8a4.25 4.25 0 00-4.25 4.25v8a4.25 4.25 0 004.25 4.25h8a4.25 4.25 0 004.25-4.25v-8A4.25 4.25 0 0016 3.75zM12 8.5a3.5 3.5 0 110 7 3.5 3.5 0 010-7zm7.5-.25a1 1 0 11-2 0 1 1 0 012 0z" />
      </svg>
    ),
  };

  return (
    <Link
      href={href}
      className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:bg-green-500 hover:text-white transition-all duration-300 transform hover:scale-110"
    >
      {icons[icon as keyof typeof icons]}
    </Link>
  );
}