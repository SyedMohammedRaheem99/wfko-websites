'use client';

import React from 'react';
import Link from 'next/link';
import siteConfig from '../../../content/site-config.json';

export default function About() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-charcoal via-gray-900 to-charcoal py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-heading font-bold text-white mb-6">
            About <span className="text-primary">WFKO</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            World Freestyle Kickboxing Organization
          </p>
          <div className="w-24 h-1 bg-primary mx-auto mt-6" />
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-heading font-bold text-white mb-6">
                Our <span className="text-primary">Mission</span>
              </h2>
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                {siteConfig.about.mission}
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                {siteConfig.about.vision}
              </p>
            </div>
            <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg p-8">
              <div className="grid grid-cols-2 gap-6 text-center">
                <div>
                  <div className="text-4xl font-bold text-primary mb-2">9</div>
                  <div className="text-gray-300 text-sm">Competitive Disciplines</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-primary mb-2">50+</div>
                  <div className="text-gray-300 text-sm">Countries Worldwide</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-primary mb-2">3</div>
                  <div className="text-gray-300 text-sm">Ring Sports</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-primary mb-2">6</div>
                  <div className="text-gray-300 text-sm">Tatami Sports</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Makes Us Unique */}
      <section className="py-20 bg-charcoal">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
              Why Freestyle Kickboxing <span className="text-secondary">Stands Out</span>
            </h2>
            <div className="w-24 h-1 bg-secondary mx-auto" />
          </div>

          <div className="space-y-16">
            <div className="text-center">
              <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
                Freestyle Kickboxing is not just another martial arts combat sport; it&apos;s an energized blend of traditional modern freestyle martial arts. What sets Freestyle Kickboxing apart is its unique Western adaptation of Eastern martial arts, creating a sport that allows everyone to participate, whether you&apos;re aiming for high-level tournaments to compete or simply looking to excel in your fitness.
              </p>
            </div>

            <div className="text-center">
              <p className="text-lg text-gray-300 max-w-4xl mx-auto leading-relaxed">
                Freestyle kickboxing is designed to improve your health, strength, flexibility and endurance, offering all physical and mental challenges. Our Freestyle Kickboxing organisation takes this even further, with a multiple range of 9 competitive disciplines that test a wide variation of skills.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Disciplines Overview */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-white mb-6">
              Our <span className="text-primary">Disciplines</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We offer three ring disciplines and 6 tatami disciplines, each with its own unique flavour and set of rules.
            </p>
            <div className="w-24 h-1 bg-primary mx-auto mt-6" />
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Ring Disciplines */}
            <div className="bg-charcoal rounded-lg p-8">
              <div className="text-center mb-8">
                <div className="text-6xl mb-4">🥊</div>
                <h3 className="text-2xl font-heading font-bold text-white mb-4">
                  Ring Disciplines
                </h3>
                <p className="text-gray-300">Full Contact, Low Kick, K-1 Rules</p>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-semibold text-primary mb-2">Freestyle Full Contact</h4>
                  <p className="text-gray-300 text-sm">
                    A Ring Discipline that comprises of Full Powered Kicks and Punches with strength above the waist.
                  </p>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-primary mb-2">Freestyle Low Kick</h4>
                  <p className="text-gray-300 text-sm">
                    A fighting discipline that allows Fighters to kick and attack other opponent&apos;s thighs, with their shins with Full Power.
                  </p>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-primary mb-2">K-1 Rules</h4>
                  <p className="text-gray-300 text-sm">
                    A fighting discipline that allows fighters to attack with knee strikes and kicks to the opponent&apos;s Head, body and legs with Full Power.
                  </p>
                </div>
              </div>
            </div>

            {/* Tatami Disciplines */}
            <div className="bg-charcoal rounded-lg p-8">
              <div className="text-center mb-8">
                <div className="text-6xl mb-4">🥋</div>
                <h3 className="text-2xl font-heading font-bold text-white mb-4">
                  Tatami Disciplines
                </h3>
                <p className="text-gray-300">6 Mat-Based Sports</p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-semibold text-secondary mb-1">Freestyle Points Fighting</h4>
                  <p className="text-gray-300 text-xs">
                    Fast dynamic pace of stop and start fighting, scoring defined by points using controlled legal techniques.
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-secondary mb-1">Freestyle Light Contact</h4>
                  <p className="text-gray-300 text-xs">
                    Fighting discipline using legal techniques above the waist with reasonable power and strength.
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-secondary mb-1">Freestyle Kick Light</h4>
                  <p className="text-gray-300 text-xs">
                    Includes kicks to the thighs with reasonable power and strength.
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-secondary mb-1">Freestyle K-1 Light</h4>
                  <p className="text-gray-300 text-xs">
                    Adds knee strikes to kicks to the thighs with reasonable power.
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-secondary mb-1">Musical and Creative Forms</h4>
                  <p className="text-gray-300 text-xs">
                    Imaginary fight against opponents using Oriental Martial Arts techniques.
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-secondary mb-1">Traditional Kata</h4>
                  <p className="text-gray-300 text-xs">
                    Combination of moves performed in specific sequences simulating combat scenarios.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/disciplines"
              className="bg-primary hover:bg-primary/90 text-charcoal px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
            >
              Explore All Disciplines
            </Link>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-charcoal">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-white mb-6">
              Our <span className="text-primary">Values</span>
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {siteConfig.about.values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg p-6 h-full">
                  <div className="text-4xl mb-4">
                    {index === 0 && '🏆'}
                    {index === 1 && '🌍'}
                    {index === 2 && '💪'}
                    {index === 3 && '🥋'}
                  </div>
                  <p className="text-gray-300 font-medium">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-heading font-bold text-white mb-6">
            Ready to Join WFKO?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Discover the world of freestyle kickboxing and become part of our global community
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-white hover:bg-gray-100 text-charcoal px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
            >
              Contact Us
            </Link>
            <Link
              href="/events"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-charcoal px-8 py-3 rounded-lg font-semibold transition-all duration-200"
            >
              View Events
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}