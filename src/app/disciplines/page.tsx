'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import disciplinesData from '../../../content/disciplines.json';

export default function Disciplines() {
  const [activeFilter, setActiveFilter] = useState('all');
  
  const filteredDisciplines = activeFilter === 'all' 
    ? disciplinesData.disciplines 
    : disciplinesData.disciplines.filter(d => d.category === activeFilter);

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-charcoal via-gray-900 to-charcoal py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-heading font-bold text-white mb-6">
            Our <span className="text-primary">Disciplines</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            9 competitive disciplines across Ring Sports and Tatami Sports
          </p>
          <div className="w-24 h-1 bg-primary mx-auto mt-6" />
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center mb-12">
            <div className="bg-charcoal rounded-lg p-2 flex space-x-2">
              <button
                onClick={() => setActiveFilter('all')}
                className={`px-6 py-2 rounded-md font-semibold transition-colors duration-200 ${
                  activeFilter === 'all'
                    ? 'bg-primary text-charcoal'
                    : 'text-gray-300 hover:text-primary'
                }`}
              >
                All Disciplines
              </button>
              <button
                onClick={() => setActiveFilter('ring')}
                className={`px-6 py-2 rounded-md font-semibold transition-colors duration-200 ${
                  activeFilter === 'ring'
                    ? 'bg-primary text-charcoal'
                    : 'text-gray-300 hover:text-primary'
                }`}
              >
                Ring Sports
              </button>
              <button
                onClick={() => setActiveFilter('tatami')}
                className={`px-6 py-2 rounded-md font-semibold transition-colors duration-200 ${
                  activeFilter === 'tatami'
                    ? 'bg-primary text-charcoal'
                    : 'text-gray-300 hover:text-primary'
                }`}
              >
                Tatami Sports
              </button>
            </div>
          </div>

          {/* Disciplines Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDisciplines.map((discipline) => (
              <div key={discipline.slug} className="group">
                <div className="bg-charcoal rounded-lg overflow-hidden border border-gray-800 hover:border-primary/50 transition-all duration-300 transform hover:-translate-y-2">
                  <div className="h-48 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center relative">
                    <div className="text-6xl">
                      {discipline.category === 'ring' ? '🥊' : '🥋'}
                    </div>
                    <div className="absolute top-4 right-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        discipline.category === 'ring'
                          ? 'bg-secondary/20 text-secondary border border-secondary/30'
                          : 'bg-primary/20 text-primary border border-primary/30'
                      }`}>
                        {discipline.category === 'ring' ? 'Ring Sport' : 'Tatami Sport'}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-heading font-bold text-white mb-3">
                      {discipline.title}
                    </h3>
                    <p className="text-gray-300 mb-6 leading-relaxed">
                      {discipline.excerpt}
                    </p>
                    <Link
                      href={`/disciplines/${discipline.slug}`}
                      className="inline-flex items-center text-primary hover:text-primary/80 font-semibold group-hover:translate-x-1 transition-transform duration-200"
                    >
                      Learn More
                      <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-20 bg-charcoal">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Ring Sports Overview */}
            <div className="text-center">
              <div className="text-8xl mb-6">🥊</div>
              <h2 className="text-3xl font-heading font-bold text-white mb-6">
                Ring <span className="text-secondary">Sports</span>
              </h2>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Our three ring sports - Full Contact, Low Kick, and K-1 Rules - represent the most intense and powerful disciplines in freestyle kickboxing. These full-contact sports test fighters&apos; power, technique, and fighting spirit in the ring.
              </p>
              <div className="bg-gradient-to-br from-secondary/20 to-primary/20 rounded-lg p-6">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-secondary mb-1">3</div>
                    <div className="text-gray-300 text-sm">Disciplines</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-secondary mb-1">Full</div>
                    <div className="text-gray-300 text-sm">Power</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-secondary mb-1">Ring</div>
                    <div className="text-gray-300 text-sm">Combat</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Tatami Sports Overview */}
            <div className="text-center">
              <div className="text-8xl mb-6">🥋</div>
              <h2 className="text-3xl font-heading font-bold text-white mb-6">
                Tatami <span className="text-primary">Sports</span>
              </h2>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Our six tatami sports offer a diverse range of competition styles, from controlled point fighting to artistic forms. These disciplines emphasize technique, precision, and artistry while maintaining the competitive spirit of martial arts.
              </p>
              <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg p-6">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-primary mb-1">6</div>
                    <div className="text-gray-300 text-sm">Disciplines</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-primary mb-1">Control</div>
                    <div className="text-gray-300 text-sm">& Precision</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-primary mb-1">Mat</div>
                    <div className="text-gray-300 text-sm">Based</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-white mb-6">
              Benefits of <span className="text-primary">Training</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Freestyle kickboxing is designed to improve your overall health, fitness, strength, endurance, flexibility, and self-confidence.
            </p>
            <div className="w-24 h-1 bg-primary mx-auto mt-6" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: '💪',
                title: 'Physical Strength',
                description: 'Build muscle strength and power through dynamic striking techniques'
              },
              {
                icon: '❤️',
                title: 'Cardiovascular Health',
                description: 'Improve heart health and endurance through intense training sessions'
              },
              {
                icon: '🧘',
                title: 'Mental Focus',
                description: 'Develop concentration, discipline, and mental resilience'
              },
              {
                icon: '🤸',
                title: 'Flexibility',
                description: 'Enhance mobility and flexibility through diverse movement patterns'
              },
              {
                icon: '🛡️',
                title: 'Self-Defense',
                description: 'Learn practical self-defense skills and techniques'
              },
              {
                icon: '🌟',
                title: 'Self-Confidence',
                description: 'Build confidence through skill development and achievement'
              }
            ].map((benefit, index) => (
              <div key={index} className="bg-charcoal rounded-lg p-6 text-center">
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <h3 className="text-lg font-heading font-bold text-white mb-3">{benefit.title}</h3>
                <p className="text-gray-300">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-heading font-bold text-white mb-6">
            Ready to Start Training?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Choose your discipline and begin your freestyle kickboxing journey today
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-white hover:bg-gray-100 text-charcoal px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
            >
              Find Training
            </Link>
            <Link
              href="/events"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-charcoal px-8 py-3 rounded-lg font-semibold transition-all duration-200"
            >
              View Competitions
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}