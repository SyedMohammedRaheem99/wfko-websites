'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const Footer = () => {
  const quickLinks = [
    { name: 'About WFKO', href: '/about' },
    { name: 'Disciplines', href: '/disciplines' },
    { name: 'Events', href: '/events' },
    { name: 'Rankings', href: '/results' },
    { name: 'Media Center', href: '/media' },
    { name: 'Contact Us', href: '/contact' },
  ];

  const legalLinks = [
    { name: 'Rules & Regulations', href: '/legal' },
    { name: 'Anti-Doping Policy', href: '/legal/anti-doping' },
    { name: 'Privacy Policy', href: '/legal/privacy' },
    { name: 'Terms of Service', href: '/legal/terms' },
    { name: 'GDPR Compliance', href: '/legal/gdpr' },
  ];

  const disciplines = [
    { name: 'Full Contact', href: '/disciplines/full-contact' },
    { name: 'Low Kick', href: '/disciplines/low-kick' },
    { name: 'K-1 Rules', href: '/disciplines/k1-rules' },
    { name: 'Points Fighting', href: '/disciplines/points-fighting' },
    { name: 'Light Contact', href: '/disciplines/light-contact' },
    { name: 'Musical Forms', href: '/disciplines/musical-forms' },
  ];

  return (
    <footer className="bg-charcoal border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and Contact Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="text-charcoal font-heading font-bold text-xl">W</span>
              </div>
              <div>
                <div className="text-primary font-heading font-bold text-xl">WFKO</div>
                <div className="text-xs text-gray-300 leading-none">World Freestyle Kickboxing</div>
              </div>
            </div>
            <p className="text-gray-300 text-sm mb-4">
              The premier global organization for Freestyle Kickboxing, featuring 9 competitive disciplines.
            </p>
            
            {/* Contact Information */}
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
                <a href="mailto:bmaa_uk@yahoo.com" className="text-gray-300 hover:text-primary text-sm">
                  bmaa_uk@yahoo.com
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                <a href="tel:+447341607795" className="text-gray-300 hover:text-primary text-sm">
                  +44 7341 607795
                </a>
              </div>
            </div>

            {/* Social Media */}
            <div className="flex space-x-4 mt-4">
              <a
                href="https://www.facebook.com/profile.php?id=61570882408319"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary transition-colors duration-200"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/official.wfko/profilecard/?igsh=MWh0bzA1OWc5Z2dsZA=="
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary transition-colors duration-200"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.647.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.549-3.26-1.427C4.365 14.676 4 13.318 4 11.987c0-1.331.365-2.689 1.189-3.574.812-.878 1.963-1.427 3.26-1.427s2.448.549 3.26 1.427c.824.885 1.189 2.243 1.189 3.574 0 1.331-.365 2.689-1.189 3.574-.812.878-1.963 1.427-3.26 1.427zm7.718-5.595a.9.9 0 01-.9-.9V9.29a.9.9 0 011.8 0v1.203c0 .497-.403.9-.9.9zm0-2.70a.9.9 0 01-.9-.9V6.59a.9.9 0 011.8 0v1.203c0 .497-.403.9-.9.9z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-primary font-heading font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-primary transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Disciplines */}
          <div>
            <h3 className="text-primary font-heading font-semibold text-lg mb-4">Disciplines</h3>
            <ul className="space-y-2">
              {disciplines.map((discipline) => (
                <li key={discipline.name}>
                  <Link
                    href={discipline.href}
                    className="text-gray-300 hover:text-primary transition-colors duration-200 text-sm"
                  >
                    {discipline.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Newsletter */}
          <div>
            <h3 className="text-primary font-heading font-semibold text-lg mb-4">Legal & Updates</h3>
            <ul className="space-y-2 mb-6">
              {legalLinks.slice(0, 3).map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-primary transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            
            {/* Newsletter Signup */}
            <div>
              <h4 className="text-white font-medium mb-2">Newsletter</h4>
              <form className="flex">
                <input
                  type="email"
                  placeholder="Enter email"
                  className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-l-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                />
                <button
                  type="submit"
                  className="bg-primary hover:bg-primary/90 text-charcoal px-4 py-2 rounded-r-md transition-colors duration-200 text-sm font-medium"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm">
            © 2025 World Freestyle Kickboxing Organization (WFKO). All rights reserved.
          </div>
          <div className="flex space-x-6 mt-4 md:mt-0">
            {legalLinks.slice(2).map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-gray-400 hover:text-primary transition-colors duration-200 text-sm"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;