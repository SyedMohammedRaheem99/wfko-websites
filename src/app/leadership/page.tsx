'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import leadershipData from '../../../content/leadership.json';

export default function Leadership() {
  const [activeContinent, setActiveContinent] = useState('all');
  
  const continents = ['all', 'Europe', 'Asia', 'Africa', 'Pan America'];
  
  const filteredLeadership = activeContinent === 'all' 
    ? leadershipData.leadership 
    : leadershipData.leadership.filter(leader => leader.continent === activeContinent);

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-charcoal via-gray-900 to-charcoal py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-heading font-bold text-white mb-6">
            Global <span className="text-primary">Leadership</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Meet the dedicated leaders driving freestyle kickboxing worldwide
          </p>
          <div className="w-24 h-1 bg-primary mx-auto mt-6" />
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center mb-12">
            <div className="bg-charcoal rounded-lg p-2 flex flex-wrap gap-2">
              {continents.map((continent) => (
                <button
                  key={continent}
                  onClick={() => setActiveContinent(continent)}
                  className={`px-4 py-2 rounded-md font-semibold transition-colors duration-200 text-sm ${
                    activeContinent === continent
                      ? 'bg-primary text-charcoal'
                      : 'text-gray-300 hover:text-primary'
                  }`}
                >
                  {continent === 'all' ? 'All Regions' : continent}
                </button>
              ))}
            </div>
          </div>

          {/* Leadership Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredLeadership.map((leader) => (
              <div key={leader.name} className="bg-charcoal rounded-lg overflow-hidden border border-gray-800 hover:border-primary/50 transition-all duration-300">
                <div className="p-8">
                  {/* Avatar */}
                  <div className="text-center mb-6">
                    <div className="w-24 h-24 bg-gradient-to-br from-primary to-secondary rounded-full mx-auto mb-4 flex items-center justify-center">
                      <span className="text-white font-bold text-2xl">
                        {leader.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div className="text-xs text-gray-400 px-3 py-1 rounded-full bg-gray-800 inline-block">
                      {leader.continent}
                    </div>
                  </div>

                  {/* Info */}
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-heading font-bold text-white mb-2">
                      {leader.name}
                    </h3>
                    <div className="text-primary font-semibold mb-1 text-sm">
                      {leader.title}
                    </div>
                    <div className="text-gray-400 text-sm flex items-center justify-center">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {leader.country}
                    </div>
                  </div>

                  {/* Bio */}
                  <p className="text-gray-300 text-sm mb-6 text-center leading-relaxed">
                    {leader.bio}
                  </p>

                  {/* Contact Info */}
                  <div className="space-y-3">
                    <a 
                      href={`mailto:${leader.email}`} 
                      className="flex items-center justify-center text-gray-300 hover:text-primary text-sm transition-colors group"
                    >
                      <svg className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                      </svg>
                      <span className="truncate">{leader.email}</span>
                    </a>
                    <a 
                      href={`tel:${leader.phone}`} 
                      className="flex items-center justify-center text-gray-300 hover:text-primary text-sm transition-colors group"
                    >
                      <svg className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                      </svg>
                      <span>{leader.phone}</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Organization Structure */}
      <section className="py-20 bg-charcoal">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-white mb-6">
              Organization <span className="text-secondary">Structure</span>
            </h2>
            <div className="w-24 h-1 bg-secondary mx-auto" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div className="bg-gray-900 rounded-lg p-6">
              <div className="text-4xl mb-4">🌍</div>
              <h3 className="text-lg font-bold text-white mb-2">World President</h3>
              <p className="text-gray-300 text-sm">
                Leading the global organization and strategic direction
              </p>
            </div>
            <div className="bg-gray-900 rounded-lg p-6">
              <div className="text-4xl mb-4">🌐</div>
              <h3 className="text-lg font-bold text-white mb-2">World Vice Presidents</h3>
              <p className="text-gray-300 text-sm">
                Supporting global operations and continental oversight
              </p>
            </div>
            <div className="bg-gray-900 rounded-lg p-6">
              <div className="text-4xl mb-4">🏛️</div>
              <h3 className="text-lg font-bold text-white mb-2">Continental Presidents</h3>
              <p className="text-gray-300 text-sm">
                Managing regional development and championships
              </p>
            </div>
            <div className="bg-gray-900 rounded-lg p-6">
              <div className="text-4xl mb-4">🇳🇿</div>
              <h3 className="text-lg font-bold text-white mb-2">National Presidents</h3>
              <p className="text-gray-300 text-sm">
                Developing the sport at national and local levels
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Continental Statistics */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-white mb-6">
              Global <span className="text-primary">Presence</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              WFKO operates across all continents with dedicated leadership
            </p>
            <div className="w-24 h-1 bg-primary mx-auto mt-6" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {continents.filter(c => c !== 'all').map((continent) => {
              const leaders = leadershipData.leadership.filter(l => l.continent === continent);
              return (
                <div key={continent} className="bg-charcoal rounded-lg p-6 text-center">
                  <div className="text-3xl mb-4">
                    {continent === 'Europe' && '🇪🇺'}
                    {continent === 'Asia' && '🌏'}
                    {continent === 'Africa' && '🌍'}
                    {continent === 'Pan America' && '🌎'}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{continent}</h3>
                  <div className="text-2xl font-bold text-primary mb-1">{leaders.length}</div>
                  <div className="text-gray-300 text-sm">Leaders</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Leadership */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-heading font-bold text-white mb-6">
            Get in Touch with Leadership
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Connect with WFKO leaders for partnerships, events, and development opportunities
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-white hover:bg-gray-100 text-charcoal px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
            >
              Contact Us
            </Link>
            <Link
              href="/about"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-charcoal px-8 py-3 rounded-lg font-semibold transition-all duration-200"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}