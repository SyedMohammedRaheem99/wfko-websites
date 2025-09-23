'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import newsData from '../../../content/news.json';

export default function Media() {
  const [activeTab, setActiveTab] = useState<'news' | 'gallery' | 'videos'>('news');

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-charcoal via-gray-900 to-charcoal py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-heading font-bold text-white mb-6">
            Media <span className="text-secondary">Center</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Latest news, photo galleries, and videos from the world of freestyle kickboxing
          </p>
          <div className="w-24 h-1 bg-secondary mx-auto mt-6" />
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="py-8 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center">
            <div className="bg-charcoal rounded-lg p-2 flex">
              <button
                onClick={() => setActiveTab('news')}
                className={`px-6 py-2 rounded-md font-semibold transition-colors duration-200 ${
                  activeTab === 'news'
                    ? 'bg-secondary text-white'
                    : 'text-gray-300 hover:text-secondary'
                }`}
              >
                Latest News
              </button>
              <button
                onClick={() => setActiveTab('gallery')}
                className={`px-6 py-2 rounded-md font-semibold transition-colors duration-200 ${
                  activeTab === 'gallery'
                    ? 'bg-secondary text-white'
                    : 'text-gray-300 hover:text-secondary'
                }`}
              >
                Photo Gallery
              </button>
              <button
                onClick={() => setActiveTab('videos')}
                className={`px-6 py-2 rounded-md font-semibold transition-colors duration-200 ${
                  activeTab === 'videos'
                    ? 'bg-secondary text-white'
                    : 'text-gray-300 hover:text-secondary'
                }`}
              >
                Videos
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* News Tab */}
      {activeTab === 'news' && (
        <section className="py-20 bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {newsData.news.map((article) => (
                <article key={article.id} className="bg-charcoal rounded-lg overflow-hidden border border-gray-800 hover:border-secondary/50 transition-all duration-300">
                  <div className="h-48 bg-gradient-to-br from-secondary/20 to-primary/20 flex items-center justify-center">
                    <div className="text-6xl">📰</div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs text-gray-400">
                        {new Date(article.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                      </span>
                      {article.featured && (
                        <span className="px-2 py-1 bg-primary/20 text-primary text-xs rounded-full">
                          Featured
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-heading font-bold text-white mb-3">
                      {article.title}
                    </h3>
                    <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-400">
                        By {article.author}
                      </span>
                      <Link
                        href={`/media/news/${article.id}`}
                        className="text-secondary hover:text-secondary/80 font-semibold text-sm"
                      >
                        Read More →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Gallery Tab */}
      {activeTab === 'gallery' && (
        <section className="py-20 bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 12 }, (_, i) => (
                <div key={i} className="aspect-square bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer">
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-4xl mb-2">🥋</div>
                      <div className="text-gray-300 text-sm">Event Photo {i + 1}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Videos Tab */}
      {activeTab === 'videos' && (
        <section className="py-20 bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array.from({ length: 6 }, (_, i) => (
                <div key={i} className="bg-charcoal rounded-lg overflow-hidden border border-gray-800 hover:border-primary/50 transition-all duration-300">
                  <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center relative">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-3">
                        <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                      <div className="text-white font-medium">Video {i + 1}</div>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="text-white font-semibold mb-2">
                      WFKO Championship Highlights {i + 1}
                    </h3>
                    <p className="text-gray-300 text-sm">
                      Watch the best moments from recent freestyle kickboxing competitions.
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-heading font-bold text-white mb-6">
            Stay Updated
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Follow us on social media for the latest updates and behind-the-scenes content
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://www.facebook.com/profile.php?id=61570882408319"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white hover:bg-gray-100 text-charcoal px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
            >
              Follow on Facebook
            </a>
            <a
              href="https://www.instagram.com/official.wfko/profilecard/?igsh=MWh0bzA1OWc5Z2dsZA=="
              target="_blank"
              rel="noopener noreferrer"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-charcoal px-8 py-3 rounded-lg font-semibold transition-all duration-200"
            >
              Follow on Instagram
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}