"use client";
import Link from "next/link";
import courseData from "../data/music.courses.json";
import { BentoGrid, BentoGridItem } from "./ui/bento-grid";
import Image from "next/image";

interface Course {
  id: number;
  title: string;
  slug: string;
  description: string;
  price: number;
  instructor: string;
  isFeatured: boolean;
  image: string;
}

export default function FeaturedCourses() {
    const featuredCourses = courseData.courses.filter((course:Course) => course.isFeatured)

  return (
    <section className="relative py-20 md:py-28 bg-black">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16 md:mb-24">
          <span className="inline-block text-sm md:text-base text-teal-400 font-sans font-semibold tracking-wider uppercase mb-4">
            Featured Courses
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight">
            Learn With the Best
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-base md:text-lg font-sans text-neutral-400 leading-relaxed">
            Handpicked courses designed to accelerate your musical journey
          </p>
        </div>

        <div className="mt-12">
          <BentoGrid className="max-w-6xl mx-auto md:auto-rows-[22rem]">
            {featuredCourses.map((course: Course, i) => (
              <BentoGridItem
                key={i}
                title={course.title}
                description={course.description}
                header={
                  <div className="relative w-full h-40 overflow-hidden rounded-lg">
                    <Image
                      src={course.image}
                      alt={course.title}
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-110"
                    />
                  </div>
                }
                button={
                  <Link
                    href={`/Courses/${course.slug}`}
                    className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-sans font-medium text-white bg-gradient-to-r from-teal-500 to-cyan-500 rounded-lg hover:shadow-lg hover:shadow-teal-500/50 transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 focus:ring-offset-black"
                  >
                    Learn More
                    <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                }
              />
            ))}
          </BentoGrid>
        </div>

        <div className="mt-16 text-center">
          <Link
            href="/Courses"
            className="inline-flex items-center justify-center px-8 py-3.5 text-base font-sans font-semibold text-white bg-transparent border-2 border-neutral-700 rounded-lg hover:border-teal-500 hover:bg-neutral-900/50 transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 focus:ring-offset-black"
          >
            View All Courses
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
