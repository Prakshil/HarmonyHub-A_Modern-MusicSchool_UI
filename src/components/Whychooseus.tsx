"use client";
import React from "react";
import { StickyScroll } from "./ui/sticky-scroll-reveal";

const musicSchoolContent = [
    {
      title: 'Personalized Instruction',
      description:
        'Embark on a musical journey thats uniquely yours. Our personalized instruction adapts to your individual needs, setting the stage for unparalleled growth and creativity. At our music school, your aspirations meet our dedicated support, creating a harmonious path to mastery.',
    },
    {
      title: 'Expert Instructors',
      description:
        'Learn from world-renowned musicians and educators who bring years of professional experience to every lesson. Our instructors are passionate about sharing their knowledge and helping you achieve your musical goals.',
    },
    {
      title: 'Flexible Learning',
      description:
        'Whether you prefer one-on-one sessions, group classes, or self-paced online courses, we offer flexible learning options that fit your schedule and learning style. Study anytime, anywhere, at your own pace.',
    },
    {
      title: 'Live Feedback & Engagement',
      description:
        'Immerse yourself in an interactive learning experience where feedback is immediate, just like real-time changes in a collaborative project. This approach enhances your understanding and mastery of music concepts and performance techniques.',
    },
    {
      title: 'Cutting-Edge Curriculum',
      description:
        'Our curriculum is continuously updated to include the latest music education trends and technologies, ensuring youre always learning with the most current and effective methods. Say goodbye to outdated materials and welcome an education that evolves with the industry.',
    },
    {
      title: 'Limitless Learning Opportunities',
      description:
        'With our expansive resource library and dynamic course offerings, youll never find yourself without something new to explore. Our platform provides continuous opportunities for growth, ensuring your musical skills are always advancing.',
    },
  ];

export default function WhyChooseUs() {
  return (
    <section className="relative py-20 md:py-28 bg-black">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16">
        <div className="text-center">
          <span className="inline-block text-sm md:text-base text-teal-400 font-sans font-semibold tracking-wider uppercase mb-4">
            Why Choose Us
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight mb-4">
            Discover Your Sound
          </h2>
          <p className="max-w-2xl mx-auto text-base md:text-lg font-sans text-neutral-400 leading-relaxed">
            A personal journey in music mastery designed for you
          </p>
        </div>
      </div>
      <StickyScroll content={musicSchoolContent} />
    </section>
  )
}
