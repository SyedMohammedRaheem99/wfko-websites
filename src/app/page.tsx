'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

// Import content data
import disciplinesData from '../../content/disciplines.json';
import eventsData from '../../content/events.json';
import leadershipData from '../../content/leadership.json';
import newsData from '../../content/news.json';
import siteConfig from '../../content/site-config.json';

export default function Home() {
  const featuredEvents = eventsData.events.filter(event => event.featured).slice(0, 3);
  const featuredDisciplines = disciplinesData.disciplines.slice(0, 6);
  const featuredLeadership = leadershipData.leadership.slice(0, 3);
  const featuredNews = newsData.news.filter(article => article.featured).slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-charcoal via-charcoal to-gray-900">
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute inset-0 bg-black/40" />
        
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-1/4 w-32 h-32 border border-primary rounded-full" />
          <div className="absolute top-1/3 right-1/3 w-48 h-48 border border-secondary rounded-full" />
          <div className="absolute bottom-1/4 left-1/3 w-24 h-24 border border-primary rounded-full" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6">
            <span className="text-white">Join the World of</span>
            <br />
            <span className="bg-gradient-to-r from-primary to-yellow-400 bg-clip-text text-transparent">
              Freestyle Kickboxing
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Events, Rankings & Membership
          </p>
          <p className="text-lg text-gray-400 mb-10 max-w-2xl mx-auto">
            Experience the energized blend of traditional and modern freestyle martial arts with WFKO's 9 competitive disciplines.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/disciplines"
              className="bg-primary hover:bg-primary/90 text-charcoal px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 transform hover:scale-105"
            >
              Explore Disciplines
            </Link>
            <Link
              href="/events"
              className="bg-transparent border-2 border-secondary text-secondary hover:bg-secondary hover:text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 transform hover:scale-105"
            >
              View Events
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="animate-bounce">
            <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
              About <span className="text-primary">Freestyle Kickboxing</span>
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-8" />
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                {siteConfig.about.mission}
              </p>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                {siteConfig.about.vision}
              </p>
              <Link
                href="/about"
                className="inline-flex items-center text-primary hover:text-primary/80 font-semibold"
              >
                Learn More About WFKO
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg p-8">
                <div className="grid grid-cols-2 gap-6 text-center">
                  <div>
                    <div className="text-3xl font-bold text-primary mb-2">9</div>
                    <div className="text-gray-300">Disciplines</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary mb-2">50+</div>
                    <div className="text-gray-300">Countries</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary mb-2">3</div>
                    <div className="text-gray-300">Ring Sports</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary mb-2">6</div>
                    <div className="text-gray-300">Tatami Sports</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Disciplines */}
      <section className="py-20 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
              Featured <span className="text-primary">Disciplines</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Discover our 9 competitive disciplines across Ring Sports and Tatami Sports
            </p>
            <div className="w-24 h-1 bg-primary mx-auto mt-6" />
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredDisciplines.map((discipline) => (
              <div key={discipline.slug} className="group">
                <div className="bg-gray-900 rounded-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                  <div className="h-48 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                    <div className="text-6xl">
                      {discipline.category === 'ring' ? '🥊' : '🥋'}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="text-sm text-primary font-semibold uppercase tracking-wide mb-2">
                      {discipline.category === 'ring' ? 'Ring Sport' : 'Tatami Sport'}
                    </div>
                    <h3 className="text-xl font-heading font-bold text-white mb-3">
                      {discipline.title}
                    </h3>
                    <p className="text-gray-300 mb-4">
                      {discipline.excerpt}
                    </p>
                    <Link
                      href={`/disciplines/${discipline.slug}`}
                      className="inline-flex items-center text-primary hover:text-primary/80 font-semibold"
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
          
          <div className="text-center mt-12">
            <Link
              href="/disciplines"
              className="bg-primary hover:bg-primary/90 text-charcoal px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
            >
              View All Disciplines
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
              Upcoming <span className="text-secondary">Events</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Join us at major championships around the world
            </p>
            <div className="w-24 h-1 bg-secondary mx-auto mt-6" />
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {featuredEvents.map((event) => (
              <div key={event.id} className="group">
                <div className="bg-charcoal rounded-lg overflow-hidden border border-gray-800 hover:border-secondary/50 transition-all duration-300">
                  <div className="h-48 bg-gradient-to-br from-secondary/20 to-primary/20 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-4xl mb-2">🏆</div>
                      <div className="text-secondary font-bold">{new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-heading font-bold text-white mb-2">
                      {event.title}
                    </h3>
                    <div className="text-gray-300 mb-4">
                      <div className="flex items-center mb-1">
                        <svg className="w-4 h-4 text-secondary mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {new Date(event.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                      </div>
                      <div className="flex items-center">
                        <svg className="w-4 h-4 text-secondary mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {event.location}
                      </div>
                    </div>
                    <p className="text-gray-400 text-sm mb-4">
                      {event.description}
                    </p>
                    <Link
                      href={`/events/${event.id}`}
                      className="bg-secondary hover:bg-secondary/90 text-white px-6 py-2 rounded-md font-semibold text-sm transition-colors duration-200 block text-center"
                    >
                      Learn More
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link
              href="/events"
              className="bg-secondary hover:bg-secondary/90 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
            >
              View All Events
            </Link>
          </div>
        </div>
      </section>

      {/* Leadership Highlight */}
      <section className="py-20 bg-charcoal">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
              Global <span className="text-primary">Leadership</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Meet the dedicated leaders driving freestyle kickboxing worldwide
            </p>
            <div className="w-24 h-1 bg-primary mx-auto mt-6" />
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {featuredLeadership.map((leader) => (
              <div key={leader.name} className="text-center">
                <div className="bg-gray-900 rounded-lg p-8 hover:shadow-xl transition-shadow duration-300">
                  <div className="w-24 h-24 bg-gradient-to-br from-primary to-secondary rounded-full mx-auto mb-6 flex items-center justify-center">
                    <span className="text-white font-bold text-2xl">
                      {leader.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <h3 className="text-xl font-heading font-bold text-white mb-2">
                    {leader.name}
                  </h3>
                  <div className="text-primary font-semibold mb-1">
                    {leader.title}
                  </div>
                  <div className="text-gray-400 text-sm mb-4">
                    {leader.country}
                  </div>
                  <div className="space-y-2">
                    <a 
                      href={`mailto:${leader.email}`} 
                      className="block text-gray-300 hover:text-primary text-sm transition-colors"
                    >
                      {leader.email}
                    </a>
                    <a 
                      href={`tel:${leader.phone}`} 
                      className="block text-gray-300 hover:text-primary text-sm transition-colors"
                    >
                      {leader.phone}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link
              href="/leadership"
              className="bg-primary hover:bg-primary/90 text-charcoal px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
            >
              View All Leadership
            </Link>
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
              Latest <span className="text-secondary">News</span>
            </h2>
            <div className="w-24 h-1 bg-secondary mx-auto" />
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {featuredNews.map((article) => (
              <article key={article.id} className="bg-charcoal rounded-lg overflow-hidden border border-gray-800 hover:border-primary/50 transition-all duration-300">
                <div className="h-48 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <div className="text-5xl">📰</div>
                </div>
                <div className="p-6">
                  <div className="text-xs text-gray-400 mb-2">
                    {new Date(article.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </div>
                  <h3 className="text-lg font-heading font-bold text-white mb-3">
                    {article.title}
                  </h3>
                  <p className="text-gray-300 text-sm mb-4">
                    {article.excerpt}
                  </p>
                  <Link
                    href={`/media/news/${article.id}`}
                    className="inline-flex items-center text-primary hover:text-primary/80 font-semibold text-sm"
                  >
                    Read More
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link
              href="/media"
              className="bg-secondary hover:bg-secondary/90 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
            >
              View All News
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-heading font-bold text-white mb-6">
            Stay Updated with WFKO
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Get the latest news, event updates, and rankings delivered to your inbox
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-white text-gray-900"
              required
            />
            <button
              type="submit"
              className="bg-charcoal hover:bg-gray-800 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}