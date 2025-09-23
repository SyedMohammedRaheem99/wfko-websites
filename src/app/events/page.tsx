'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import eventsData from '../../../content/events.json';

export default function Events() {
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
  
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();
  
  const sortedEvents = eventsData.events.sort((a, b) => 
    new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  const upcomingEvents = sortedEvents.filter(event => 
    new Date(event.date) >= currentDate
  );

  const generateCalendarDays = () => {
    const firstDay = new Date(currentYear, currentMonth, 1);
    const lastDay = new Date(currentYear, currentMonth + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day);
    }
    
    return days;
  };

  const getEventForDate = (day: number) => {
    if (!day) return null;
    const dateStr = new Date(currentYear, currentMonth, day).toISOString().split('T')[0];
    return eventsData.events.find(event => event.date === dateStr);
  };

  const downloadICS = (event: { id: string; title: string; description: string; date: string; venue: string; location: string }) => {
    const startDate = new Date(event.date).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    const endDate = new Date(new Date(event.date).getTime() + 8 * 60 * 60 * 1000)
      .toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//WFKO//Event Calendar//EN
BEGIN:VEVENT
UID:${event.id}@wfko.org
DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z
DTSTART:${startDate}
DTEND:${endDate}
SUMMARY:${event.title}
DESCRIPTION:${event.description}
LOCATION:${event.venue}, ${event.location}
URL:${window.location.origin}/events/${event.id}
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${event.title.replace(/\s+/g, '_')}.ics`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-charcoal via-gray-900 to-charcoal py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-heading font-bold text-white mb-6">
            Events & <span className="text-secondary">Calendar</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Join us at major championships and events around the world
          </p>
          <div className="w-24 h-1 bg-secondary mx-auto mt-6" />
        </div>
      </section>

      {/* View Toggle */}
      <section className="py-8 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center">
            <div className="bg-charcoal rounded-lg p-2 flex">
              <button
                onClick={() => setViewMode('list')}
                className={`px-6 py-2 rounded-md font-semibold transition-colors duration-200 ${
                  viewMode === 'list'
                    ? 'bg-secondary text-white'
                    : 'text-gray-300 hover:text-secondary'
                }`}
              >
                List View
              </button>
              <button
                onClick={() => setViewMode('calendar')}
                className={`px-6 py-2 rounded-md font-semibold transition-colors duration-200 ${
                  viewMode === 'calendar'
                    ? 'bg-secondary text-white'
                    : 'text-gray-300 hover:text-secondary'
                }`}
              >
                Calendar View
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* List View */}
      {viewMode === 'list' && (
        <section className="py-20 bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-heading font-bold text-white mb-12 text-center">
              Upcoming Events
            </h2>
            
            <div className="space-y-8">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="bg-charcoal rounded-lg overflow-hidden border border-gray-800 hover:border-secondary/50 transition-all duration-300">
                  <div className="md:flex">
                    <div className="md:w-1/3 bg-gradient-to-br from-secondary/20 to-primary/20 p-8 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-6xl mb-4">🏆</div>
                        <div className="text-secondary font-bold text-lg">
                          {new Date(event.date).toLocaleDateString('en-US', { 
                            month: 'short', 
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </div>
                      </div>
                    </div>
                    <div className="md:w-2/3 p-8">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-2xl font-heading font-bold text-white mb-2">
                            {event.title}
                          </h3>
                          <div className="flex items-center text-gray-300 mb-2">
                            <svg className="w-5 h-5 text-secondary mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            {event.location}
                          </div>
                          <div className="flex items-center text-gray-300 mb-4">
                            <svg className="w-5 h-5 text-secondary mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                            </svg>
                            {event.venue}
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => downloadICS(event)}
                            className="p-2 bg-gray-800 hover:bg-gray-700 rounded-md text-gray-300 hover:text-white transition-colors"
                            title="Download to Calendar"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                          </button>
                        </div>
                      </div>
                      
                      <p className="text-gray-300 mb-6 leading-relaxed">
                        {event.description}
                      </p>
                      
                      <div className="mb-6">
                        <h4 className="text-lg font-semibold text-white mb-3">Featured Disciplines:</h4>
                        <div className="flex flex-wrap gap-2">
                          {event.disciplines.map((discipline) => (
                            <span 
                              key={discipline}
                              className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm"
                            >
                              {discipline.replace('-', ' ').split(' ').map(word => 
                                word.charAt(0).toUpperCase() + word.slice(1)
                              ).join(' ')}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <div className="flex flex-col sm:flex-row gap-4">
                        <Link
                          href={`/events/${event.id}`}
                          className="bg-secondary hover:bg-secondary/90 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200 text-center"
                        >
                          Event Details
                        </Link>
                        <button className="bg-primary hover:bg-primary/90 text-charcoal px-6 py-3 rounded-lg font-semibold transition-colors duration-200">
                          Register Now
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Calendar View */}
      {viewMode === 'calendar' && (
        <section className="py-20 bg-gray-900">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-charcoal rounded-lg p-8">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-heading font-bold text-white">
                  {new Date(currentYear, currentMonth).toLocaleDateString('en-US', { 
                    month: 'long', 
                    year: 'numeric' 
                  })}
                </h2>
                <div className="text-gray-400 text-sm">
                  Events are marked in gold
                </div>
              </div>
              
              <div className="grid grid-cols-7 gap-2 mb-4">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                  <div key={day} className="text-center font-semibold text-gray-400 py-2">
                    {day}
                  </div>
                ))}
              </div>
              
              <div className="grid grid-cols-7 gap-2">
                {generateCalendarDays().map((day, index) => {
                  const event = day ? getEventForDate(day) : null;
                  return (
                    <div
                      key={index}
                      className={`aspect-square p-2 rounded-lg border transition-colors ${
                        day
                          ? event
                            ? 'bg-primary/20 border-primary text-white hover:bg-primary/30 cursor-pointer'
                            : 'bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700'
                          : 'border-transparent'
                      }`}
                      title={event ? event.title : undefined}
                    >
                      {day && (
                        <div className="h-full flex flex-col">
                          <div className="text-sm font-medium">{day}</div>
                          {event && (
                            <div className="text-xs text-primary mt-1 truncate">
                              {event.title}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Event Stats */}
      <section className="py-20 bg-charcoal">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-white mb-6">
              2025 <span className="text-primary">Championship Series</span>
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto" />
          </div>

          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="bg-gray-900 rounded-lg p-8">
              <div className="text-4xl mb-4">🌍</div>
              <div className="text-3xl font-bold text-primary mb-2">3</div>
              <div className="text-gray-300">Continents</div>
            </div>
            <div className="bg-gray-900 rounded-lg p-8">
              <div className="text-4xl mb-4">🏆</div>
              <div className="text-3xl font-bold text-primary mb-2">9</div>
              <div className="text-gray-300">Disciplines</div>
            </div>
            <div className="bg-gray-900 rounded-lg p-8">
              <div className="text-4xl mb-4">👥</div>
              <div className="text-3xl font-bold text-primary mb-2">500+</div>
              <div className="text-gray-300">Expected Athletes</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-heading font-bold text-white mb-6">
            Ready to Compete?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Register for upcoming events and be part of the WFKO championship series
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white hover:bg-gray-100 text-charcoal px-8 py-3 rounded-lg font-semibold transition-colors duration-200">
              Register for Events
            </button>
            <Link
              href="/contact"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-charcoal px-8 py-3 rounded-lg font-semibold transition-all duration-200"
            >
              Contact for Info
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}