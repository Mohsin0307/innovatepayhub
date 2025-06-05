"use client"
import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#2c4a5c] text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <Link href="/" className="text-2xl font-bold text-[#4ecdc4]">
                InnovatePay Hub
              </Link>
              <p className="text-sm text-gray-300 mt-2">
                Innovative Payment Solutions
              </p>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-6">
              Transforming the future of digital payments with cutting-edge technology 
              and innovative solutions for businesses worldwide.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              <Link 
                href="https://linkedin.com" 
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#4ecdc4] transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </Link>
              <Link 
                href="https://twitter.com" 
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#4ecdc4] transition-colors duration-300"
                aria-label="Twitter"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </Link>
              <Link 
                href="https://facebook.com" 
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#4ecdc4] transition-colors duration-300"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </Link>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white">Services</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/services/payment-processing" className="text-gray-300 hover:text-[#4ecdc4] transition-colors duration-300 text-sm">
                  Payment Processing
                </Link>
              </li>
              <li>
                <Link href="/services/digital-wallets" className="text-gray-300 hover:text-[#4ecdc4] transition-colors duration-300 text-sm">
                  Digital Wallets
                </Link>
              </li>
              <li>
                <Link href="/services/merchant-solutions" className="text-gray-300 hover:text-[#4ecdc4] transition-colors duration-300 text-sm">
                  Merchant Solutions
                </Link>
              </li>
              <li>
                <Link href="/services/api-integration" className="text-gray-300 hover:text-[#4ecdc4] transition-colors duration-300 text-sm">
                  API Integration
                </Link>
              </li>
              <li>
                <Link href="/services/security" className="text-gray-300 hover:text-[#4ecdc4] transition-colors duration-300 text-sm">
                  Security & Compliance
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white">Company</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-gray-300 hover:text-[#4ecdc4] transition-colors duration-300 text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-gray-300 hover:text-[#4ecdc4] transition-colors duration-300 text-sm">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/news" className="text-gray-300 hover:text-[#4ecdc4] transition-colors duration-300 text-sm">
                  News & Updates
                </Link>
              </li>
              <li>
                <Link href="/case-studies" className="text-gray-300 hover:text-[#4ecdc4] transition-colors duration-300 text-sm">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/partners" className="text-gray-300 hover:text-[#4ecdc4] transition-colors duration-300 text-sm">
                  Partners
                </Link>
              </li>
            </ul>
          </div>

          {/* Support & Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white">Support</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-[#4ecdc4] transition-colors duration-300 text-sm">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/support" className="text-gray-300 hover:text-[#4ecdc4] transition-colors duration-300 text-sm">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="/documentation" className="text-gray-300 hover:text-[#4ecdc4] transition-colors duration-300 text-sm">
                  Documentation
                </Link>
              </li>
              <li>
                <Link href="/developer" className="text-gray-300 hover:text-[#4ecdc4] transition-colors duration-300 text-sm">
                  Developer Resources
                </Link>
              </li>
              <li>
                <Link href="/status" className="text-gray-300 hover:text-[#4ecdc4] transition-colors duration-300 text-sm">
                  System Status
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-600">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 text-sm text-gray-400">
              <p>&copy; {currentYear} InnovatePay Hub. All rights reserved.</p>
              <div className="flex space-x-6">
                <Link href="/privacy" className="hover:text-[#4ecdc4] transition-colors duration-300">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="hover:text-[#4ecdc4] transition-colors duration-300">
                  Terms of Service
                </Link>
                <Link href="/cookies" className="hover:text-[#4ecdc4] transition-colors duration-300">
                  Cookie Policy
                </Link>
              </div>
            </div>
            
            {/* Back to Top Button */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="group flex items-center space-x-2 text-sm text-gray-400 hover:text-[#4ecdc4] transition-colors duration-300"
              aria-label="Back to top"
            >
              <span>Back to top</span>
              <svg 
                className="w-4 h-4 group-hover:-translate-y-1 transition-transform duration-300" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}