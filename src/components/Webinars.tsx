'use client'
import Link from "next/link"
import { HoverEffect } from "./ui/card-hover-effect";

 const featuredWebinars = [
    {
      title: 'Understanding Music Theory',
      description:
        'Dive deep into the fundamentals of music theory and enhance your musical skills with comprehensive lessons.',
      slug: 'understanding-music-theory',
      isFeatured: true,
    },
    {
      title: 'The Art of Songwriting',
      description:
        'Learn the craft of songwriting from experienced musicians and songwriters who have shaped the industry.',
      slug: 'the-art-of-songwriting',
      isFeatured: true,
    },
    {
      title: 'Mastering Your Instrument',
      description:
        'Advanced techniques to master your musical instrument of choice with expert guidance.',
      slug: 'mastering-your-instrument',
      isFeatured: true,
    },
    {
      title: 'Music Production Essentials',
      description:
        'Get started with music production with this comprehensive overview of modern techniques.',
      slug: 'music-production-essentials',
      isFeatured: true,
    },
    {
      title: 'Live Performance Techniques',
      description:
        'Enhance your live performance skills with expert tips and strategies from professional performers.',
      slug: 'live-performance-techniques',
      isFeatured: true,
    },
    {
      title: 'Digital Music Marketing',
      description:
        'Learn how to promote your music effectively in the digital age and build your audience.',
      slug: 'digital-music-marketing',
      isFeatured: true,
    },
  ];

function UpcomingWebinars() {
  return (
    <section className="relative py-20 md:py-28 bg-black">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16 md:mb-20">
          <span className="inline-block text-sm md:text-base text-teal-400 font-sans font-semibold tracking-wider uppercase mb-4">
            Featured Webinars
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight mb-4">
            Enhance Your Musical Journey
          </h2>
          <p className="max-w-2xl mx-auto text-base md:text-lg font-sans text-neutral-400 leading-relaxed">
            Join live sessions with industry experts and expand your musical horizons
          </p>
        </div>

        <div className="mt-12">
          <HoverEffect
            items={featuredWebinars.map(webinar => (
              {
                title: webinar.title,
                description: webinar.description,
                link: `/webinars/${webinar.slug}`
              }
            ))}
          />
        </div>

        <div className="mt-16 text-center">
          <Link 
            href="/Courses"
            className="inline-flex items-center justify-center px-8 py-3.5 text-base font-sans font-semibold text-white bg-transparent border-2 border-neutral-700 rounded-lg hover:border-teal-500 hover:bg-neutral-900/50 transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 focus:ring-offset-black"
          >
            View All Webinars
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default UpcomingWebinars