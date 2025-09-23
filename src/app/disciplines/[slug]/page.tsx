'use client';

import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import disciplinesData from '../../../../content/disciplines.json';

interface DisciplinePageProps {
  params: {
    slug: string;
  };
}

export default function DisciplinePage({ params }: DisciplinePageProps) {
  const discipline = disciplinesData.disciplines.find(d => d.slug === params.slug);

  if (!discipline) {
    notFound();
  }

  const relatedDisciplines = disciplinesData.disciplines
    .filter(d => d.category === discipline.category && d.slug !== discipline.slug)
    .slice(0, 3);

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-charcoal via-gray-900 to-charcoal py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-4">
                <span className={`px-3 py-1 rounded-full text-sm font-semibold mr-4 ${
                  discipline.category === 'ring'
                    ? 'bg-secondary/20 text-secondary border border-secondary/30'
                    : 'bg-primary/20 text-primary border border-primary/30'
                }`}>
                  {discipline.category === 'ring' ? 'Ring Sport' : 'Tatami Sport'}
                </span>
                <Link
                  href="/disciplines"
                  className="text-gray-400 hover:text-primary transition-colors"
                >
                  ← Back to Disciplines
                </Link>
              </div>
              <h1 className="text-5xl md:text-6xl font-heading font-bold text-white mb-6">
                {discipline.title}
              </h1>
              <p className="text-xl text-gray-300 leading-relaxed">
                {discipline.excerpt}
              </p>
            </div>
            <div className="text-center">
              <div className="w-48 h-48 mx-auto bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center">
                <div className="text-8xl">
                  {discipline.category === 'ring' ? '🥊' : '🥋'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Description Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg prose-invert max-w-none">
            <h2 className="text-3xl font-heading font-bold text-white mb-8">
              About {discipline.title}
            </h2>
            <p className="text-gray-300 leading-relaxed mb-8 text-lg">
              {discipline.full_description}
            </p>
          </div>
        </div>
      </section>

      {/* Characteristics Section */}
      <section className="py-20 bg-charcoal">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-heading font-bold text-white mb-12 text-center">
            Key Characteristics
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {discipline.category === 'ring' ? (
              <>
                <div className="bg-gray-900 rounded-lg p-6 text-center">
                  <div className="text-4xl mb-4">💥</div>
                  <h3 className="text-lg font-bold text-white mb-2">Full Power</h3>
                  <p className="text-gray-300">
                    Full contact strikes with maximum power and intensity
                  </p>
                </div>
                <div className="bg-gray-900 rounded-lg p-6 text-center">
                  <div className="text-4xl mb-4">🥊</div>
                  <h3 className="text-lg font-bold text-white mb-2">Ring Combat</h3>
                  <p className="text-gray-300">
                    Fought in a traditional boxing ring environment
                  </p>
                </div>
                <div className="bg-gray-900 rounded-lg p-6 text-center">
                  <div className="text-4xl mb-4">🏆</div>
                  <h3 className="text-lg font-bold text-white mb-2">Championship</h3>
                  <p className="text-gray-300">
                    Elite level competition with professional rules
                  </p>
                </div>
              </>
            ) : (
              <>
                <div className="bg-gray-900 rounded-lg p-6 text-center">
                  <div className="text-4xl mb-4">🎯</div>
                  <h3 className="text-lg font-bold text-white mb-2">Precision</h3>
                  <p className="text-gray-300">
                    Emphasis on technique and controlled execution
                  </p>
                </div>
                <div className="bg-gray-900 rounded-lg p-6 text-center">
                  <div className="text-4xl mb-4">🥋</div>
                  <h3 className="text-lg font-bold text-white mb-2">Tatami Based</h3>
                  <p className="text-gray-300">
                    Performed on traditional martial arts mats
                  </p>
                </div>
                <div className="bg-gray-900 rounded-lg p-6 text-center">
                  <div className="text-4xl mb-4">🎨</div>
                  <h3 className="text-lg font-bold text-white mb-2">Artistry</h3>
                  <p className="text-gray-300">
                    Combines martial arts with creative expression
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Training Benefits */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-heading font-bold text-white mb-12 text-center">
            Training Benefits
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-charcoal font-bold">1</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">Physical Fitness</h3>
                  <p className="text-gray-300">
                    Improve strength, flexibility, and cardiovascular endurance
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-charcoal font-bold">2</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">Mental Discipline</h3>
                  <p className="text-gray-300">
                    Develop focus, concentration, and mental resilience
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-charcoal font-bold">3</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">Self-Confidence</h3>
                  <p className="text-gray-300">
                    Build confidence through skill mastery and achievement
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg p-8">
              <div className="text-center">
                <div className="text-6xl mb-4">
                  {discipline.category === 'ring' ? '🥊' : '🥋'}
                </div>
                <h3 className="text-xl font-bold text-white mb-4">
                  Start Training {discipline.title}
                </h3>
                <p className="text-gray-300 mb-6">
                  Ready to begin your journey in {discipline.title}? Find a certified instructor near you.
                </p>
                <Link
                  href="/contact"
                  className={`inline-block px-6 py-3 rounded-lg font-semibold transition-colors duration-200 ${
                    discipline.category === 'ring'
                      ? 'bg-secondary hover:bg-secondary/90 text-white'
                      : 'bg-primary hover:bg-primary/90 text-charcoal'
                  }`}
                >
                  Find Training
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Disciplines */}
      {relatedDisciplines.length > 0 && (
        <section className="py-20 bg-charcoal">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-heading font-bold text-white mb-12 text-center">
              Related {discipline.category === 'ring' ? 'Ring' : 'Tatami'} Sports
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              {relatedDisciplines.map((related) => (
                <div key={related.slug} className="bg-gray-900 rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                  <div className="h-32 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                    <div className="text-4xl">
                      {related.category === 'ring' ? '🥊' : '🥋'}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-heading font-bold text-white mb-2">
                      {related.title}
                    </h3>
                    <p className="text-gray-300 text-sm mb-4">
                      {related.excerpt}
                    </p>
                    <Link
                      href={`/disciplines/${related.slug}`}
                      className="inline-flex items-center text-primary hover:text-primary/80 font-semibold text-sm"
                    >
                      Learn More
                      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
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
            Ready to Compete?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join upcoming {discipline.title} competitions and test your skills
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/events"
              className="bg-white hover:bg-gray-100 text-charcoal px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
            >
              View Events
            </Link>
            <Link
              href="/results"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-charcoal px-8 py-3 rounded-lg font-semibold transition-all duration-200"
            >
              View Rankings
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}