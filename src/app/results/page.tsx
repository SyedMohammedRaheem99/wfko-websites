'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import rankingsData from '../../../content/rankings.json';

export default function Results() {
  const [activeGender, setActiveGender] = useState<'male' | 'female'>('male');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'rank' | 'points' | 'name' | 'discipline'>('rank');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  const currentRankings = rankingsData.rankings[activeGender];
  
  const filteredAndSortedRankings = currentRankings
    .filter(athlete => 
      athlete.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      athlete.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
      athlete.discipline.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      let aValue = a[sortBy];
      let bValue = b[sortBy];
      
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }
      
      if (sortOrder === 'asc') {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
      }
    });

  const handleSort = (column: 'rank' | 'points' | 'name' | 'discipline') => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('asc');
    }
  };

  const getSortIcon = (column: 'rank' | 'points' | 'name' | 'discipline') => {
    if (sortBy !== column) return '↕️';
    return sortOrder === 'asc' ? '↑' : '↓';
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-charcoal via-gray-900 to-charcoal py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-heading font-bold text-white mb-6">
            Results & <span className="text-primary">Rankings</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Official WFKO athlete rankings and competition results
          </p>
          <div className="w-24 h-1 bg-primary mx-auto mt-6" />
        </div>
      </section>

      {/* Controls Section */}
      <section className="py-8 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Gender Toggle */}
            <div className="bg-charcoal rounded-lg p-2 flex">
              <button
                onClick={() => setActiveGender('male')}
                className={`px-6 py-2 rounded-md font-semibold transition-colors duration-200 ${
                  activeGender === 'male'
                    ? 'bg-primary text-charcoal'
                    : 'text-gray-300 hover:text-primary'
                }`}
              >
                Men&apos;s Rankings
              </button>
              <button
                onClick={() => setActiveGender('female')}
                className={`px-6 py-2 rounded-md font-semibold transition-colors duration-200 ${
                  activeGender === 'female'
                    ? 'bg-primary text-charcoal'
                    : 'text-gray-300 hover:text-primary'
                }`}
              >
                Women&apos;s Rankings
              </button>
            </div>

            {/* Search */}
            <div className="flex-1 max-w-md">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search athletes, countries, or disciplines..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-2 pl-10 bg-charcoal border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-white"
                />
                <svg className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rankings Table */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-charcoal rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th 
                      className="text-left p-4 text-gray-300 hover:text-primary cursor-pointer transition-colors"
                      onClick={() => handleSort('rank')}
                    >
                      <div className="flex items-center">
                        Rank {getSortIcon('rank')}
                      </div>
                    </th>
                    <th 
                      className="text-left p-4 text-gray-300 hover:text-primary cursor-pointer transition-colors"
                      onClick={() => handleSort('name')}
                    >
                      <div className="flex items-center">
                        Athlete {getSortIcon('name')}
                      </div>
                    </th>
                    <th className="text-left p-4 text-gray-300">Country</th>
                    <th 
                      className="text-left p-4 text-gray-300 hover:text-primary cursor-pointer transition-colors"
                      onClick={() => handleSort('discipline')}
                    >
                      <div className="flex items-center">
                        Discipline {getSortIcon('discipline')}
                      </div>
                    </th>
                    <th 
                      className="text-left p-4 text-gray-300 hover:text-primary cursor-pointer transition-colors"
                      onClick={() => handleSort('points')}
                    >
                      <div className="flex items-center">
                        Points {getSortIcon('points')}
                      </div>
                    </th>
                    <th className="text-left p-4 text-gray-300">Record</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAndSortedRankings.map((athlete, index) => (
                    <tr 
                      key={`${athlete.name}-${index}`}
                      className="border-b border-gray-800 hover:bg-gray-800 transition-colors"
                    >
                      <td className="p-4">
                        <div className="flex items-center">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 font-bold text-sm ${
                            athlete.rank === 1 ? 'bg-yellow-500 text-black' :
                            athlete.rank === 2 ? 'bg-gray-400 text-black' :
                            athlete.rank === 3 ? 'bg-orange-600 text-white' :
                            'bg-gray-700 text-gray-300'
                          }`}>
                            {athlete.rank}
                          </div>
                          {athlete.rank <= 3 && (
                            <div className="text-xl">
                              {athlete.rank === 1 && '🥇'}
                              {athlete.rank === 2 && '🥈'}
                              {athlete.rank === 3 && '🥉'}
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="font-semibold text-white">{athlete.name}</div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center">
                          <span className="text-gray-300">{athlete.country}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm">
                          {athlete.discipline}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="font-bold text-primary">{athlete.points.toLocaleString()}</div>
                      </td>
                      <td className="p-4">
                        <div className="text-gray-300">
                          <span className="text-green-400">{athlete.wins}W</span>
                          <span className="mx-1">-</span>
                          <span className="text-red-400">{athlete.losses}L</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {filteredAndSortedRankings.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 text-lg">No athletes found matching your search criteria.</div>
            </div>
          )}
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-charcoal">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-white mb-6">
              Championship <span className="text-secondary">Statistics</span>
            </h2>
            <div className="w-24 h-1 bg-secondary mx-auto" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-gray-900 rounded-lg p-6 text-center">
              <div className="text-4xl mb-4">👨‍🦱</div>
              <div className="text-2xl font-bold text-primary mb-2">
                {rankingsData.rankings.male.length}
              </div>
              <div className="text-gray-300">Male Athletes</div>
            </div>
            <div className="bg-gray-900 rounded-lg p-6 text-center">
              <div className="text-4xl mb-4">👩‍🦱</div>
              <div className="text-2xl font-bold text-primary mb-2">
                {rankingsData.rankings.female.length}
              </div>
              <div className="text-gray-300">Female Athletes</div>
            </div>
            <div className="bg-gray-900 rounded-lg p-6 text-center">
              <div className="text-4xl mb-4">🌍</div>
              <div className="text-2xl font-bold text-primary mb-2">
                {new Set([...rankingsData.rankings.male, ...rankingsData.rankings.female].map(a => a.country)).size}
              </div>
              <div className="text-gray-300">Countries</div>
            </div>
            <div className="bg-gray-900 rounded-lg p-6 text-center">
              <div className="text-4xl mb-4">🥋</div>
              <div className="text-2xl font-bold text-primary mb-2">
                {new Set([...rankingsData.rankings.male, ...rankingsData.rankings.female].map(a => a.discipline)).size}
              </div>
              <div className="text-gray-300">Disciplines</div>
            </div>
          </div>
        </div>
      </section>

      {/* Top Countries */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-white mb-6">
              Leading <span className="text-primary">Countries</span>
            </h2>
            <p className="text-xl text-gray-300">
              Countries with the most top-ranked athletes
            </p>
            <div className="w-24 h-1 bg-primary mx-auto mt-6" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {(() => {
              const countryStats = [...rankingsData.rankings.male, ...rankingsData.rankings.female]
                .reduce((acc, athlete) => {
                  acc[athlete.country] = (acc[athlete.country] || 0) + 1;
                  return acc;
                }, {} as Record<string, number>);
              
              const topCountries = Object.entries(countryStats)
                .sort(([,a], [,b]) => b - a)
                .slice(0, 6);

              return topCountries.map(([country, count], index) => (
                <div key={country} className="bg-charcoal rounded-lg p-6 text-center">
                  <div className="text-3xl mb-4">
                    {index === 0 && '🥇'}
                    {index === 1 && '🥈'}
                    {index === 2 && '🥉'}
                    {index > 2 && '🏅'}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{country}</h3>
                  <div className="text-xl font-bold text-primary mb-1">{count}</div>
                  <div className="text-gray-300 text-sm">Ranked Athletes</div>
                </div>
              ));
            })()}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-heading font-bold text-white mb-6">
            Climb the Rankings
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Compete in WFKO events and earn your place among the world&apos;s best
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/events"
              className="bg-white hover:bg-gray-100 text-charcoal px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
            >
              View Events
            </Link>
            <Link
              href="/disciplines"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-charcoal px-8 py-3 rounded-lg font-semibold transition-all duration-200"
            >
              Choose Discipline
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}