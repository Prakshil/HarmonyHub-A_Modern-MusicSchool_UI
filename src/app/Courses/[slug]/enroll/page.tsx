'use client'
import Image from "next/image";
import React, { FormEvent, useState } from "react";
import Link from "next/link";
import courseData from "@/data/music.courses.json";
import { BackgroundBeams } from "@/components/ui/background-beams";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";

interface Course {
  id: number;
  title: string;
  slug: string;
  description: string;
  price: number;
  instructor: string;
  isFeatured: boolean;
  image: string;
  duration?: string;
  level?: string;
  lessons?: number;
  students?: number;
  rating?: number;
  detailedDescription?: string;
  whatYouLearn?: string[];
  prerequisites?: string;
}

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

function CourseEnrollPage({ params }: PageProps) {
  const { slug } = React.use(params);
  const course = courseData.courses.find((c: Course) => c.slug === slug);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    paymentMethod: 'credit-card',
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log('Enrollment submitted:', { course: course?.title, ...formData });
    
    // Reset form after submission
    setFormData({
      name: '',
      email: '',
      phone: '',
      address: '',
      paymentMethod: 'credit-card',
    });
    
    alert(`Thank you for enrolling in ${course?.title}! We'll send you an email confirmation shortly.`);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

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
            className="inline-flex items-center justify-center px-6 py-3 text-base font-sans font-semibold text-white bg-gradient-to-r from-teal-500 to-cyan-500 rounded-lg hover:shadow-lg hover:shadow-teal-500/50 transition-all duration-300 hover:scale-105"
          >
            Back to All Courses
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black py-16 md:py-24 pt-32 md:pt-36 relative overflow-hidden">
      <BackgroundBeams className="absolute top-0 left-0 w-full h-full z-0 opacity-30" />
      
      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <div className="flex items-center space-x-2 text-sm font-sans text-neutral-400">
            <Link href="/" className="hover:text-teal-400 transition-colors duration-300">
              Home
            </Link>
            <span>/</span>
            <Link href="/Courses" className="hover:text-teal-400 transition-colors duration-300">
              Courses
            </Link>
            <span>/</span>
            <Link href={`/Courses/${course.slug}`} className="hover:text-teal-400 transition-colors duration-300">
              {course.title}
            </Link>
            <span>/</span>
            <span className="text-neutral-300">Enroll</span>
          </div>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16">
          {/* Left Column - Course Summary */}
          <div className="space-y-8">
            <div>
              <span className="inline-block text-sm md:text-base text-teal-400 font-sans font-semibold tracking-wider uppercase mb-4">
                Enrollment
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight mb-6">
                Enroll in {course.title}
              </h1>
            </div>

            {/* Course Card */}
            <CardContainer className="inter-var">
              <CardBody className="bg-neutral-900 relative group/card hover:shadow-2xl hover:shadow-teal-500/[0.1] border border-neutral-800 rounded-2xl p-6 transition-all duration-300 hover:border-teal-500/50">
                <CardItem translateZ="50" className="mb-4">
                  <div className="relative h-48 w-full rounded-xl overflow-hidden mb-4">
                    <Image
                      src={course.image}
                      alt={course.title}
                      fill
                      className="object-cover rounded-xl group-hover/card:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <h2 className="text-2xl font-heading font-bold text-white mb-3">
                    {course.title}
                  </h2>
                  <p className="text-base font-sans text-neutral-300 leading-relaxed mb-4">
                    {course.description}
                  </p>
                </CardItem>

                <div className="space-y-4 pt-4 border-t border-neutral-800">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-sans font-medium text-neutral-400">Instructor</span>
                    <span className="text-base font-sans font-semibold text-white">{course.instructor}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base font-sans font-medium text-neutral-300">Course Price</span>
                    <span className="text-3xl md:text-4xl font-heading font-bold text-teal-400">${course.price}</span>
                  </div>
                </div>
              </CardBody>
            </CardContainer>

            {/* Course Features */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6">
              <h3 className="text-xl font-heading font-bold text-white mb-4">What's Included</h3>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <svg className="w-5 h-5 text-teal-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm font-sans text-neutral-300">Lifetime access to course materials</span>
                </li>
                <li className="flex items-start space-x-3">
                  <svg className="w-5 h-5 text-teal-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm font-sans text-neutral-300">Certificate of completion</span>
                </li>
                <li className="flex items-start space-x-3">
                  <svg className="w-5 h-5 text-teal-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm font-sans text-neutral-300">Community support access</span>
                </li>
                <li className="flex items-start space-x-3">
                  <svg className="w-5 h-5 text-teal-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm font-sans text-neutral-300">30-day money-back guarantee</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column - Enrollment Form */}
          <div>
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8">
              <h2 className="text-2xl font-heading font-bold text-white mb-6">Student Information</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-sans font-medium text-neutral-300 mb-2">
                    Full Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full px-5 py-4 rounded-lg border border-neutral-800 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 bg-neutral-950 text-white placeholder:text-neutral-600 font-sans transition-all duration-300"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-sans font-medium text-neutral-300 mb-2">
                    Email Address <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john.doe@example.com"
                    className="w-full px-5 py-4 rounded-lg border border-neutral-800 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 bg-neutral-950 text-white placeholder:text-neutral-600 font-sans transition-all duration-300"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-sans font-medium text-neutral-300 mb-2">
                    Phone Number <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 123-4567"
                    className="w-full px-5 py-4 rounded-lg border border-neutral-800 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 bg-neutral-950 text-white placeholder:text-neutral-600 font-sans transition-all duration-300"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="address" className="block text-sm font-sans font-medium text-neutral-300 mb-2">
                    Address
                  </label>
                  <textarea
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Your address (optional)"
                    rows={3}
                    className="w-full px-5 py-4 rounded-lg border border-neutral-800 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 bg-neutral-950 text-white placeholder:text-neutral-600 font-sans resize-none transition-all duration-300"
                  />
                </div>

                <div>
                  <label htmlFor="paymentMethod" className="block text-sm font-sans font-medium text-neutral-300 mb-2">
                    Payment Method <span className="text-red-400">*</span>
                  </label>
                  <select
                    id="paymentMethod"
                    name="paymentMethod"
                    value={formData.paymentMethod}
                    onChange={handleChange}
                    className="w-full px-5 py-4 rounded-lg border border-neutral-800 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 bg-neutral-950 text-white font-sans transition-all duration-300"
                    required
                  >
                    <option value="credit-card">Credit Card</option>
                    <option value="debit-card">Debit Card</option>
                    <option value="paypal">PayPal</option>
                    <option value="bank-transfer">Bank Transfer</option>
                  </select>
                </div>

                {/* Price Summary */}
                <div className="bg-neutral-950 border border-neutral-800 rounded-lg p-6 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base font-sans font-medium text-neutral-300">Course Fee</span>
                    <span className="text-lg font-sans font-semibold text-white">${course.price}</span>
                  </div>
                  <div className="flex justify-between items-center pt-3 border-t border-neutral-800">
                    <span className="text-lg font-heading font-bold text-white">Total Amount</span>
                    <span className="text-3xl font-heading font-bold text-teal-400">${course.price}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 rounded-lg bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-sans font-semibold text-base hover:shadow-lg hover:shadow-teal-500/50 transition-all duration-300 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 focus:ring-offset-black"
                >
                  Complete Enrollment - ${course.price}
                </button>

                <p className="text-xs font-sans text-neutral-500 text-center">
                  By enrolling, you agree to our Terms of Service and Privacy Policy. 
                  You can cancel anytime within 30 days for a full refund.
                </p>
              </form>
            </div>

            <div className="mt-6 text-center">
              <Link
                href={`/Courses/${course.slug}`}
                className="inline-flex items-center text-sm font-sans text-neutral-400 hover:text-teal-400 transition-colors duration-300"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Course Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CourseEnrollPage;

