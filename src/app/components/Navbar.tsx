'use client'
import Link from 'next/link'
import { useState } from 'react'
import { Menu, X, ChevronDown } from 'lucide-react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [showSubmenu, setShowSubmenu] = useState(false)
  
  const toggleMenu = () => setIsOpen(!isOpen)

  return (
    <>
      <nav className="bg-[#2c4a5c] pl-10 shadow-md p-4 flex justify-between items-center relative z-40">
        <Link href="/" className="text-xl font-bold text-white">
          InnovatePay Hub
        </Link>
        <button 
          onClick={toggleMenu} 
          className="p-2 pr-10 hover:bg-gray-600 rounded-md transition-colors text-white"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>
      
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={toggleMenu}
        />
      )}
      
      {/* Sidebar */}
      <aside className={`fixed top-0 pr-5 right-0 w-80 h-full bg-[#2c4a5c] text-white z-50 shadow-2xl transition-transform duration-300 ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex justify-between items-center p-6 border-b border-gray-600">
          <span className="text-lg font-semibold">Navigation</span>
          <button 
            onClick={toggleMenu}
            className="p-1 hover:bg-gray-600 rounded-md transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <nav className="p-6">
          <ul className="space-y-1">
            <li>
              <Link 
                href="/" 
                className="block py-3 px-4 text-[#4ecdc4] hover:bg-gray-700 rounded-md transition-colors font-medium"
                onClick={toggleMenu}
              >
                Home
              </Link>
            </li>
            <li>
              <Link 
                href="/" 
                className="block py-3 px-4 hover:bg-gray-700 rounded-md transition-colors"
                onClick={toggleMenu}
              >
                About
              </Link>
            </li>
            <li>
              <Link 
                href="/" 
                className="block py-3 px-4 hover:bg-gray-700 rounded-md transition-colors"
                onClick={toggleMenu}
              >
                Our experience
              </Link>
            </li>
            <li>
              <div>
                <button
                  onClick={() => setShowSubmenu(!showSubmenu)}
                  className="flex items-center justify-between w-full py-3 px-4 hover:bg-gray-700 rounded-md transition-colors"
                >
                  <span>Sponsorship sectors</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${showSubmenu ? 'rotate-180' : ''}`} />
                </button>
                {showSubmenu && (
                  <ul className="mt-1 ml-4 space-y-1">
                    <li>
                      <Link 
                        href="/" 
                        className="block py-2 px-4 text-sm text-gray-300 hover:text-white hover:bg-gray-700 rounded-md transition-colors"
                        onClick={toggleMenu}
                      >
                        Sport
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/" 
                        className="block py-2 px-4 text-sm text-gray-300 hover:text-white hover:bg-gray-700 rounded-md transition-colors"
                        onClick={toggleMenu}
                      >
                        Entertainment
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/" 
                        className="block py-2 px-4 text-sm text-gray-300 hover:text-white hover:bg-gray-700 rounded-md transition-colors"
                        onClick={toggleMenu}
                      >
                        Education
                      </Link>
                    </li>
                  </ul>
                )}
              </div>
            </li>
            <li>
              <Link 
                href="/" 
                className="block py-3 px-4 hover:bg-gray-700 rounded-md transition-colors"
                onClick={toggleMenu}
              >
                Case studies
              </Link>
            </li>
            <li>
              <Link 
                href="/" 
                className="block py-3 px-4 hover:bg-gray-700 rounded-md transition-colors"
                onClick={toggleMenu}
              >
                News
              </Link>
            </li>
            <li>
              <Link 
                href="/" 
                className="block py-3 px-4 hover:bg-gray-700 rounded-md transition-colors"
                onClick={toggleMenu}
              >
                Sponsorship services
              </Link>
            </li>
            <li>
              <Link 
                href="/" 
                className="block py-3 px-4 hover:bg-gray-700 rounded-md transition-colors"
                onClick={toggleMenu}
              >
                Services for Sponsors
              </Link>
            </li>
            <li>
              <Link 
                href="/" 
                className="block py-3 px-4 hover:bg-gray-700 rounded-md transition-colors"
                onClick={toggleMenu}
              >
                Events Management
              </Link>
            </li>
            <li>
              <Link 
                href="/" 
                className="block py-3 px-4 hover:bg-gray-700 rounded-md transition-colors"
                onClick={toggleMenu}
              >
                Privacy Policy
              </Link>
            </li>
            
          </ul>
        </nav>
      </aside>
    </>
  )
}