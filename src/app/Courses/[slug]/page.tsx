'use client'
import Image from "next/image";
import React from "react";
import Link from "next/link";
import courseData from "@/data/music.courses.json";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import { BackgroundBeams } from "@/components/ui/background-beams";
import { IconClock, IconUsers, IconStar, IconBook, IconChartBar, IconCheck } from "@tabler/icons-react";

interface Course {
  id: number;
  title: string;
  slug: string;
  description: string;
  price: number;
  instructor: string;
  isFeatured: boolean;
  image: string;
  duration: string;
  level: string;
  lessons: number;
  students: number;
  rating: number;
  detailedDescription: string;
  whatYouLearn: string[];
  prerequisites: string;
}

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

function CourseDetailPage({ params }: PageProps) {
  const { slug } = React.use(params);
  const course = courseData.courses.find((c: Course) => c.slug === slug);

  if (!course) {
    return (
      <div className="min-h-screen bg-black py-16 md:py-24 pt-32 md:pt-36 flex items-center justify-center">
        <div className="text-center px-6 md:px-12">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
            Course Not Found
          </h1>
          <p className="text-base md:text-lg font-sans text-neutral-400 mb-8">
            The course you're looking for doesn't exist.
          </p>
          <Link
            href="/Courses"
            className="inline-flex items-center justify-center px-6 py-3 text-base font-sans font-semibold text-white bg-linear-to-r from-teal-500 to-cyan-500 rounded-lg hover:shadow-lg hover:shadow-teal-500/50 transition-all duration-300 hover:scale-105"
          >
            Back to All Courses
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black py-12 pt-24 relative overflow-hidden">
      <BackgroundBeams className="absolute top-0 left-0 w-full h-full z-0 opacity-20" />
      
      {/* Hero Section */}
      <div className="relative z-10 bg-gradient-to-b from-neutral-950 to-black border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
          <Link href="/" className="inline-flex items-center text-teal-400 hover:text-teal-300 mb-6 transition-colors">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Courses
          </Link>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="inline-block px-3 py-1 bg-teal-600/20 border border-teal-600 rounded-full text-teal-400 text-sm font-semibold mb-4">
                {course.level}
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
                {course.title}
              </h1>
              <p className="text-xl text-gray-300 mb-6">
                {course.description}
              </p>
              
              <div className="flex flex-wrap items-center gap-6 text-gray-300 mb-8">
                <div className="flex items-center gap-2">
                  <IconStar className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  <span className="font-semibold">{course.rating}</span>
                  <span className="text-gray-400">rating</span>
                </div>
                <div className="flex items-center gap-2">
                  <IconUsers className="w-5 h-5 text-teal-400" />
                  <span>{course.students.toLocaleString()} students</span>
                </div>
                <div className="flex items-center gap-2">
                  <IconClock className="w-5 h-5 text-teal-400" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <IconBook className="w-5 h-5 text-teal-400" />
                  <span>{course.lessons} lessons</span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">
                    {course.instructor.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="text-sm text-gray-400">Instructor</p>
                  <p className="text-lg font-semibold text-white">{course.instructor}</p>
                </div>
              </div>
            </div>

            {/* Course Image Card */}
            <div className="lg:col-span-1">
              <div className="relative h-64 lg:h-full rounded-xl overflow-hidden border border-neutral-800 shadow-2xl">
                <Image
                  src={course.image}
                  alt={course.title}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Course Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* About This Course */}
            <div className="bg-neutral-950 rounded-xl p-8 border border-neutral-800 shadow-lg">
              <h2 className="text-3xl font-bold text-white mb-4 flex items-center">
                <IconBook className="w-8 h-8 text-teal-400 mr-3" />
                About This Course
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed">
                {course.detailedDescription}
              </p>
            </div>

            {/* What You'll Learn */}
            <div className="bg-neutral-950 rounded-xl p-8 border border-neutral-800 shadow-lg">
              <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                <IconChartBar className="w-8 h-8 text-teal-400 mr-3" />
                What You'll Learn
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {course.whatYouLearn.map((item, index) => (
                  <div key={index} className="flex items-start gap-3 bg-neutral-900/50 p-4 rounded-lg border border-neutral-800">
                    <IconCheck className="w-6 h-6 text-teal-400 shrink-0 mt-0.5" />
                    <span className="text-gray-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Prerequisites */}
            <div className="bg-neutral-950 rounded-xl p-8 border border-neutral-800 shadow-lg">
              <h2 className="text-3xl font-bold text-white mb-4">
                Requirements
              </h2>
              <div className="flex items-start gap-3 bg-neutral-900/50 p-4 rounded-lg border border-neutral-800">
                <svg className="w-6 h-6 text-teal-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-gray-300 text-lg">
                  {course.prerequisites}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Pricing Card (Sticky) */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="bg-neutral-950 rounded-xl p-8 border border-neutral-800 shadow-2xl">
                <div className="text-center mb-6">
                  <p className="text-gray-400 mb-2">Course Price</p>
                  <div className="flex items-baseline justify-center gap-2">
                    <span className="text-5xl font-bold text-white">
                      ${course.price}
                    </span>
                  </div>
                  <p className="text-gray-400 mt-2 text-sm">One-time payment • Lifetime access</p>
                </div>

                <Link
                  href={`/Courses/${course.slug}/enroll`}
                  className="block w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white font-bold py-4 px-6 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-teal-500/50 mb-3 text-center"
                >
                  Enroll Now
                </Link>

                <Link
                  href="/"
                  className="block w-full text-center border-2 border-neutral-800 hover:border-teal-500 text-gray-300 hover:text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-300"
                >
                  Preview Course
                </Link>

                <div className="mt-8 pt-8 border-t border-neutral-800 space-y-3">
                  <h3 className="text-lg font-semibold text-white mb-4">
                    This course includes:
                  </h3>
                  <div className="space-y-3 text-gray-300">
                    <div className="flex items-center gap-3">
                      <IconClock className="w-5 h-5 text-teal-400" />
                      <span>{course.duration} of content</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <IconBook className="w-5 h-5 text-teal-400" />
                      <span>{course.lessons} video lessons</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <IconChartBar className="w-5 h-5 text-teal-400" />
                      <span>{course.level} level</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <IconCheck className="w-5 h-5 text-teal-400" />
                      <span>Lifetime access</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <IconCheck className="w-5 h-5 text-teal-400" />
                      <span>Certificate of completion</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <IconCheck className="w-5 h-5 text-teal-400" />
                      <span>30-day money-back guarantee</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-neutral-800">
                  <p className="text-center text-sm text-gray-400">
                    <IconUsers className="w-4 h-4 inline mr-1" />
                    {course.students.toLocaleString()} students enrolled
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CourseDetailPage;

