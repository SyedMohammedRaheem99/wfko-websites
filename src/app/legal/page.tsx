'use client';

import React from 'react';
import Link from 'next/link';

export default function Legal() {
  const documents = [
    {
      title: 'Official Competition Rules',
      description: 'Complete rules and regulations for all 9 WFKO disciplines',
      downloadUrl: '#',
      category: 'Rules & Regulations'
    },
    {
      title: 'Anti-Doping Policy',
      description: 'WFKO anti-doping policy and prohibited substances list',
      downloadUrl: '/legal/anti-doping',
      category: 'Anti-Doping'
    },
    {
      title: 'Referee Guidelines',
      description: 'Official guidelines for WFKO certified referees',
      downloadUrl: '#',
      category: 'Officials'
    },
    {
      title: 'Event Organization Manual',
      description: 'Guidelines for organizing WFKO sanctioned events',
      downloadUrl: '#',
      category: 'Event Management'
    },
    {
      title: 'Medical & Safety Protocols',
      description: 'Health and safety requirements for competitions',
      downloadUrl: '#',
      category: 'Medical'
    },
    {
      title: 'Privacy Policy',
      description: 'How we collect, use, and protect your personal information',
      downloadUrl: '/legal/privacy',
      category: 'Legal'
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-charcoal via-gray-900 to-charcoal py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-heading font-bold text-white mb-6">
            Legal & <span className="text-primary">Documentation</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Official rules, regulations, and legal documentation for WFKO operations
          </p>
          <div className="w-24 h-1 bg-primary mx-auto mt-6" />
        </div>
      </section>

      {/* Document Library */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-heading font-bold text-white mb-6">
              Document <span className="text-secondary">Library</span>
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Access official WFKO documentation, rules, and legal information
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {documents.map((doc, index) => (
              <div key={index} className="bg-charcoal rounded-lg border border-gray-800 hover:border-primary/50 transition-all duration-300">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 bg-primary/20 text-primary text-sm rounded-full">
                      {doc.category}
                    </span>
                    <div className="text-2xl">📄</div>
                  </div>
                  <h3 className="text-lg font-heading font-bold text-white mb-3">
                    {doc.title}
                  </h3>
                  <p className="text-gray-300 text-sm mb-6 leading-relaxed">
                    {doc.description}
                  </p>
                  <div className="flex space-x-3">
                    <Link
                      href={doc.downloadUrl}
                      className="flex-1 bg-primary hover:bg-primary/90 text-charcoal px-4 py-2 rounded-md font-semibold text-sm transition-colors duration-200 text-center"
                    >
                      {doc.downloadUrl.startsWith('#') ? 'Download PDF' : 'View Details'}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GDPR Notice */}
      <section className="py-20 bg-charcoal">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-900 rounded-lg p-8">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-charcoal" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
              </div>
              <h2 className="text-2xl font-heading font-bold text-white">
                GDPR Compliance & Cookie Policy
              </h2>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              WFKO is committed to protecting your privacy and complying with GDPR regulations. We use cookies to enhance your browsing experience and analyze website traffic. By continuing to use this website, you consent to our use of cookies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/legal/privacy"
                className="bg-primary hover:bg-primary/90 text-charcoal px-6 py-3 rounded-lg font-semibold transition-colors duration-200 text-center"
              >
                View Privacy Policy
              </Link>
              <Link
                href="/legal/gdpr"
                className="bg-transparent border border-primary text-primary hover:bg-primary hover:text-charcoal px-6 py-3 rounded-lg font-semibold transition-all duration-200 text-center"
              >
                GDPR Information
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-heading font-bold text-white mb-6">
              Quick <span className="text-primary">Links</span>
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto" />
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            <Link
              href="/legal/anti-doping"
              className="bg-charcoal rounded-lg p-6 text-center hover:shadow-xl transition-shadow duration-300 group"
            >
              <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">🚫</div>
              <h3 className="text-white font-semibold mb-2">Anti-Doping</h3>
              <p className="text-gray-300 text-sm">Policy & Procedures</p>
            </Link>
            <Link
              href="/legal/privacy"
              className="bg-charcoal rounded-lg p-6 text-center hover:shadow-xl transition-shadow duration-300 group"
            >
              <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">🔒</div>
              <h3 className="text-white font-semibold mb-2">Privacy Policy</h3>
              <p className="text-gray-300 text-sm">Data Protection</p>
            </Link>
            <Link
              href="/legal/terms"
              className="bg-charcoal rounded-lg p-6 text-center hover:shadow-xl transition-shadow duration-300 group"
            >
              <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">📋</div>
              <h3 className="text-white font-semibold mb-2">Terms of Service</h3>
              <p className="text-gray-300 text-sm">Usage Terms</p>
            </Link>
            <Link
              href="/contact"
              className="bg-charcoal rounded-lg p-6 text-center hover:shadow-xl transition-shadow duration-300 group"
            >
              <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">📞</div>
              <h3 className="text-white font-semibold mb-2">Contact Legal</h3>
              <p className="text-gray-300 text-sm">Legal Inquiries</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}