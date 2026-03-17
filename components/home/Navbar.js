'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  PhoneIcon, 
  EnvelopeIcon, 
  MagnifyingGlassIcon, 
  UserIcon, 
  Bars3Icon, 
  XMarkIcon,
  ChevronDownIcon 
} from '@heroicons/react/24/outline';
import { FiPhone, FiMail } from 'react-icons/fi';
import { FaInstagram, FaWhatsapp } from 'react-icons/fa';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const navLinks = [
    { name: 'Home', href: '/', hasDropdown: false },
    { name: 'Destinations', href: '/destinations', hasDropdown: false },
    { name: 'Tours', href: '/tours', hasDropdown: false },
    { 
      name: 'Pages', 
      href: '#', 
      hasDropdown: true,
      dropdownItems: [
        { name: 'About Us', href: '/about' },
        { name: 'Our Team', href: '/team' },
        { name: 'FAQ', href: '/faq' },
        { name: 'Gallery', href: '/gallery' },
      ]
    },
    { name: 'News', href: '/blog', hasDropdown: false },
    { name: 'Contact', href: '/contact', hasDropdown: false },
  ];

  return (
    <header className="fixed w-full z-50 bg-white">
    {/* Top Bar */}
<div className="bg-gray-900 text-white py-2 text-sm">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex flex-wrap items-center justify-between gap-2">
      {/* Left Side - Contact Info */}
      <div className="flex items-center space-x-4 md:space-x-6">
        {/* Phone */}
        <div className="flex items-center space-x-2">
          <PhoneIcon className="h-4 w-4 text-gray-400" />
          <span className="hidden sm:inline">+92 666 999 0000</span>
        </div>
        
        {/* Email */}
        <div className="flex items-center space-x-2">
          <EnvelopeIcon className="h-4 w-4 text-gray-400" />
          <span className="hidden sm:inline">needhelp@company.com</span>
        </div>
      </div>

      {/* Right Side - Social Icons & Enquire Button */}
      <div className="flex items-center space-x-3">
        {/* Instagram Icon */}
        <a 
          href="https://www.instagram.com/heritagerajasthantour?igsh=eHVhdWNxMTkzM29p" 
          target="_blank" 
          rel="noopener noreferrer"
          className="hover:text-pink-500 transition-colors"
        >
          <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
          </svg>
        </a>

        {/* WhatsApp Icon */}
        <a 
          href="https://wa.me/8000968113" 
          target="_blank" 
          rel="noopener noreferrer"
          className="hover:text-green-500 transition-colors"
        >
          <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.125.554 4.125 1.523 5.869L.533 23.116l5.365-1.404C7.338 22.659 9.594 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.85 0-3.598-.5-5.083-1.365l-.365-.214-3.18.833.852-3.105-.226-.382C3.537 16.306 3 14.202 3 12 3 7.038 7.038 3 12 3s9 4.038 9 9-4.038 9-9 9z" />
          </svg>
        </a>

        {/* Separator Line */}
        <div className="w-px h-4 bg-gray-700 mx-1"></div>

        {/* Enquire Now Button */}
        <Link
          href="/enquire"
          className="bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold py-1.5 px-4 rounded transition-colors"
        >
          ENQUIRE NOW
        </Link>
      </div>
    </div>
  </div>
</div>

      {/* Main Navbar */}
      <nav className="bg-white shadow-sm py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center">
  <img 
    src="/images/logo.png" 
    alt="Logo" 
    className="h-20 w-25"
  />
</Link>

            {/* Desktop Menu - Center */}
            <div className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <div
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => link.hasDropdown && setActiveDropdown(link.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  {link.hasDropdown ? (
                    <button
                      className="text-sm font-medium flex items-center gap-1 text-gray-700 hover:text-orange-500 transition-colors"
                    >
                      {link.name}
                      <ChevronDownIcon className={`w-4 h-4 transition-transform ${activeDropdown === link.name ? 'rotate-180' : ''}`} />
                    </button>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-sm font-medium text-gray-700 hover:text-orange-500 transition-colors"
                    >
                      {link.name}
                    </Link>
                  )}

                  {/* Dropdown Menu */}
                  {link.hasDropdown && activeDropdown === link.name && (
                    <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-xl py-2 animate-fadeIn">
                      {link.dropdownItems.map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-500 transition-colors"
                          onClick={() => setActiveDropdown(null)}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Right Section - Icons & Guide Button */}
            <div className="flex items-center space-x-4">
              {/* Search Icon */}
              <button className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors">
                <MagnifyingGlassIcon className="h-5 w-5" />
              </button>
              
              {/* User Icon */}
              <button className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors">
                <UserIcon className="h-5 w-5" />
              </button>

         
              
              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
              >
                {isMobileMenuOpen ? (
                  <XMarkIcon className="h-6 w-6" />
                ) : (
                  <Bars3Icon className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-lg mt-2 py-4 border-t max-h-[80vh] overflow-y-auto">
              <div className="max-w-7xl mx-auto px-4">
                {/* Mobile Contact Info */}
                <div className="bg-gray-50 p-4 rounded-lg mb-4 space-y-2">
                  <div className="flex items-center space-x-2 text-gray-600">
                    <PhoneIcon className="h-4 w-4" />
                    <span className="text-sm">+92 666 999 0000</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <EnvelopeIcon className="h-4 w-4" />
                    <span className="text-sm">needhelp@company.com</span>
                  </div>
                </div>

                {/* Mobile Navigation Links */}
                {navLinks.map((link) => (
                  <div key={link.name} className="border-b border-gray-100 last:border-0">
                    {link.hasDropdown ? (
                      <div className="py-3">
                        <div className="flex items-center justify-between text-gray-900 font-medium">
                          <span>{link.name}</span>
                          <button
                            onClick={() => setActiveDropdown(activeDropdown === link.name ? null : link.name)}
                            className="p-1"
                          >
                            <ChevronDownIcon className={`w-4 h-4 transition-transform ${activeDropdown === link.name ? 'rotate-180' : ''}`} />
                          </button>
                        </div>
                        {activeDropdown === link.name && (
                          <div className="mt-2 pl-4 space-y-2">
                            {link.dropdownItems.map((item) => (
                              <Link
                                key={item.name}
                                href={item.href}
                                className="block py-2 text-sm text-gray-600 hover:text-orange-500"
                                onClick={() => {
                                  setActiveDropdown(null);
                                  setIsMobileMenuOpen(false);
                                }}
                              >
                                {item.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <Link
                        href={link.href}
                        className="block py-3 text-gray-900 font-medium hover:text-orange-500"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {link.name}
                      </Link>
                    )}
                  </div>
                ))}               
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}